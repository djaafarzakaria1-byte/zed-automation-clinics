// Shared inbound WhatsApp handling for Meta Cloud API (and simple JSON from Make/ManyChat).
import { secrets } from "base44:runtime";
import { getClinicBySlug, normalizePhone } from "@/lib/clinic.server";
import { runClinicAgent } from "@/lib/clinic-agent.server";

export function verifyToken() {
  try {
    return secrets.get("WHATSAPP_VERIFY_TOKEN") || "";
  } catch {
    return "";
  }
}

// Meta X-Hub-Signature-256 verification with WHATSAPP_APP_SECRET (skipped when unset).
export async function validMetaSignature(request, rawBody) {
  let appSecret = "";
  try {
    appSecret = secrets.get("WHATSAPP_APP_SECRET") || "";
  } catch {
    appSecret = "";
  }
  if (!appSecret) return true;
  const header = request.headers.get("x-hub-signature-256") || "";
  if (!header.startsWith("sha256=")) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(appSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  const expected = `sha256=${[...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("")}`;
  if (expected.length !== header.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) diff |= expected.charCodeAt(i) ^ header.charCodeAt(i);
  return diff === 0;
}

// Accepts Meta payloads (entry[].changes[].value.messages[]) or { phone, message, name, clinic }.
export function extractMessages(payload) {
  const out = [];
  let phoneNumberId = "";
  const entries = Array.isArray(payload?.entry) ? payload.entry : [];
  for (const entry of entries) {
    for (const change of Array.isArray(entry?.changes) ? entry.changes : []) {
      const value = change?.value || {};
      if (value?.metadata?.phone_number_id) phoneNumberId = String(value.metadata.phone_number_id);
      const names = {};
      for (const contact of Array.isArray(value.contacts) ? value.contacts : []) {
        if (contact?.wa_id) names[normalizePhone(contact.wa_id)] = contact?.profile?.name || "";
      }
      for (const msg of Array.isArray(value.messages) ? value.messages : []) {
        if (!msg?.from) continue;
        const from = normalizePhone(msg.from);
        const text =
          msg.text?.body ||
          msg.button?.text ||
          msg.interactive?.button_reply?.title ||
          msg.interactive?.list_reply?.title ||
          "";
        out.push({ from, text: String(text || "").trim(), name: names[from] || "", type: msg.type || "text" });
      }
    }
  }
  if (!out.length && (payload?.phone || payload?.from) && (payload?.message || payload?.body)) {
    out.push({
      from: normalizePhone(payload.phone || payload.from),
      text: String(payload.message || payload.body).trim(),
      name: payload.name || "",
      type: "text",
    });
  }
  return { messages: out, phoneNumberId, clinicSlug: String(payload?.clinic || payload?.clinic_slug || "") };
}

const toArray = (page) => (Array.isArray(page) ? page : page?.items || []);

// Resolves the tenant: explicit slug → Meta phone_number_id → first active clinic.
export async function resolveClinic(svc, { clinicSlug = "", phoneNumberId = "" }) {
  if (clinicSlug) {
    const clinic = await getClinicBySlug(svc, clinicSlug);
    if (clinic) return clinic;
  }
  if (phoneNumberId) {
    const byPhone = toArray(
      await svc.entities.Clinic.filter({ whatsapp_phone_id: phoneNumberId }, { limit: 1 }),
    )[0];
    if (byPhone) return byPhone;
  }
  const active = toArray(await svc.entities.Clinic.filter({ status: "active" }, { limit: 1 }))[0];
  if (active) return active;
  return toArray(await svc.entities.Clinic.list({ limit: 1 }))[0] || null;
}

export async function handleInbound(svc, { payload, clinicSlug = "", phoneNumberId = "", channel = "whatsapp" }) {
  const clinic = await resolveClinic(svc, { clinicSlug, phoneNumberId });
  const { messages } = extractMessages(payload);
  const replies = [];
  if (!clinic) return { received: messages.length, replies, clinic: null };
  for (const msg of messages) {
    if (!msg.text) {
      replies.push("أعتذر، أقدر أساعدك بالرسائل النصية فقط. اكتب لي طلبك وأنا في الخدمة.");
      continue;
    }
    const res = await runClinicAgent(svc, {
      clinic,
      phone: msg.from,
      body: msg.text,
      name: msg.name,
      channel,
    });
    replies.push(...(res.replies || []));
  }
  return { received: messages.length, replies, clinic };
}