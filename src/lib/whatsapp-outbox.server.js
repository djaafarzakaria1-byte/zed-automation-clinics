import { secrets } from "base44:runtime";
import { appointmentMs, formatDayLabel, formatTimeLabel } from "@/lib/whatsappConfig";

function readSecret(name) {
  try {
    return secrets.get(name) || "";
  } catch {
    return "";
  }
}

export function providerConfigured() {
  return Boolean(readSecret("WHATSAPP_TOKEN") && readSecret("WHATSAPP_PHONE_NUMBER_ID"));
}

export async function sendWhatsapp(phone, body) {
  const token = readSecret("WHATSAPP_TOKEN");
  const phoneNumberId = readSecret("WHATSAPP_PHONE_NUMBER_ID");
  if (!token || !phoneNumberId) {
    return { status: "queued", provider_response: "no_provider" };
  }
  try {
    const res = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: phone,
        type: "text",
        text: { preview_url: true, body },
      }),
    });
    const raw = await res.text();
    return { status: res.ok ? "sent" : "failed", provider_response: raw.slice(0, 500) };
  } catch (error) {
    return { status: "failed", provider_response: String(error?.message || error).slice(0, 500) };
  }
}

export async function logInbound(
  svc,
  {
    clinic_id = "",
    phone,
    body,
    intent = "",
    status = "received",
    appointmentId = "",
    patient_id = "",
    channel = "whatsapp",
    needs_human = false,
    human_takeover = false,
    meta = null,
  },
) {
  return svc.entities.MessageLog.create({
    clinic_id,
    patient_id,
    phone,
    direction: "in",
    channel,
    body,
    intent,
    appointment_id: appointmentId || "",
    status,
    needs_human,
    human_takeover,
    provider_response: "",
    ...(meta ? { meta_json: meta } : {}),
  });
}

export async function deliverMessage(
  svc,
  { clinic_id = "", phone, body, intent = "", appointmentId = "", patient_id = "", channel = "whatsapp", meta = null },
) {
  const result = await sendWhatsapp(phone, body);
  const log = await svc.entities.MessageLog.create({
    clinic_id,
    patient_id,
    phone,
    direction: "out",
    channel,
    body,
    intent,
    appointment_id: appointmentId || "",
    status: result.status,
    provider_response: result.provider_response,
    ...(meta ? { meta_json: meta } : {}),
  });
  return { ...result, log };
}

// Sends every queued message once a WhatsApp provider is connected.
export async function flushQueuedMessages(svc) {
  if (!providerConfigured()) return { flushed: 0, skipped: true };
  const page = await svc.entities.MessageLog.filter(
    { direction: "out", status: "queued" },
    { sort: "created_date", limit: 50 },
  );
  const rows = Array.isArray(page) ? page : page.items || [];
  let flushed = 0;
  for (const row of rows) {
    const result = await sendWhatsapp(row.phone, row.body);
    if (result.status === "queued") break;
    await svc.entities.MessageLog.update(row.id, {
      status: result.status,
      provider_response: result.provider_response,
    });
    flushed += 1;
  }
  return { flushed, skipped: false };
}

function appointmentLine(appt) {
  return `${formatDayLabel(appt.date)} — ${formatTimeLabel(appt.time)}`;
}

function reminderText(ctx, appt) {
  const name = appt.patient_name ? ` ${appt.patient_name}` : "";
  return `تذكير بموعدك${name} في ${ctx.nameAr}:\nالخدمة: ${appt.service || "—"}\nالموعد: ${appointmentLine(appt)}\nالعنوان: ${ctx.addressAr || ""}\nإذا تبغى تأجل أو تلغي، اكتب لنا هنا.`;
}

function noShowText(ctx, appt) {
  const name = appt.patient_name ? ` ${appt.patient_name}` : "";
  return `هلا${name}، لاحظنا إنك ما قدرت تحضر موعدك في ${ctx.nameAr} (${appointmentLine(appt)}).\nودنا نرتب لك موعد ثاني يناسبك، اكتب لنا الوقت اللي يناسبك ونحجزه لك.`;
}

function reviewText(ctx, appt) {
  const name = appt.patient_name ? ` ${appt.patient_name}` : "";
  return `هلا${name} 👋\nشكراً لزيارتك ${ctx.nameAr}. نسعد بتقييمك لتجربتك:\n${ctx.mapUrl || "اكتب لنا تقييمك هنا"}\nوإذا تبغى تحجز موعد متابعة، اكتب لنا هنا.`;
}

function coldLeadText(ctx) {
  return `هلا 👋\nما زلنا في خدمتك في ${ctx.nameAr}. تحب نحجز لك موعد؟ اكتب لنا الخدمة والوقت اللي يناسبك.`;
}

async function clinicContexts(svc, clinicIds) {
  const ids = [...new Set(clinicIds.filter(Boolean))];
  const map = {};
  if (!ids.length) return map;
  const { getClinicById, loadClinicContext } = await import("@/lib/clinic.server");
  for (const id of ids) {
    const clinic = await getClinicById(svc, id);
    if (clinic) map[id] = await loadClinicContext(svc, clinic);
  }
  return map;
}

// Four automation flows, all tenant-scoped:
// 1) 24h reminder  2) no-show recovery  3) post-visit review request  4) cold lead re-engagement
export async function processReminders(svc) {
  const now = Date.now();
  const result = { reminders: 0, noShows: 0, reviews: 0, reengaged: 0, flushed: 0 };

  const flushed = await flushQueuedMessages(svc);
  result.flushed = flushed.flushed || 0;

  const page = await svc.entities.Appointment.filter(
    { status: { $in: ["pending", "confirmed", "rescheduled", "completed"] } },
    { sort: "date", limit: 200 },
  );
  const rows = Array.isArray(page) ? page : page.items || [];
  const contexts = await clinicContexts(svc, rows.map((a) => a.clinic_id));
  const { recordEvent } = await import("@/lib/automation.server");

  for (const appt of rows) {
    const ctx = contexts[appt.clinic_id];
    if (!ctx) continue;
    const ts = appointmentMs(appt.date, appt.time || "00:00");
    if (ts === null) continue;
    const hoursTo = (ts - now) / 3600000;
    const hoursSince = (now - ts) / 3600000;

    // 1) reminder 24h before
    if (
      !appt.reminder_sent &&
      hoursTo > 0 &&
      hoursTo <= 24 &&
      ["pending", "confirmed", "rescheduled"].includes(appt.status)
    ) {
      await deliverMessage(svc, {
        clinic_id: appt.clinic_id,
        phone: appt.phone,
        body: reminderText(ctx, appt),
        intent: "reminder",
        appointmentId: appt.id,
      });
      await svc.entities.Appointment.update(appt.id, { reminder_sent: true });
      await recordEvent(svc, {
        clinic_id: appt.clinic_id,
        event: "reminder_due",
        payload: { appointment_id: appt.id, phone: appt.phone, date: appt.date, time: appt.time },
      });
      result.reminders += 1;
      continue;
    }

    // 2) no-show recovery: appointment passed 3h+ and still pending/confirmed
    if (!appt.no_show_sent && hoursSince >= 3 && ["pending", "confirmed", "rescheduled"].includes(appt.status)) {
      await deliverMessage(svc, {
        clinic_id: appt.clinic_id,
        phone: appt.phone,
        body: noShowText(ctx, appt),
        intent: "no_show_recovery",
        appointmentId: appt.id,
      });
      await svc.entities.Appointment.update(appt.id, { status: "no_show", no_show_sent: true });
      await recordEvent(svc, {
        clinic_id: appt.clinic_id,
        event: "no_show_recovery",
        payload: { appointment_id: appt.id, phone: appt.phone },
      });
      result.noShows += 1;
      continue;
    }

    // 3) post-visit review request
    if (!appt.review_sent && (appt.status === "completed" || (appt.status === "confirmed" && hoursSince >= 2))) {
      await deliverMessage(svc, {
        clinic_id: appt.clinic_id,
        phone: appt.phone,
        body: reviewText(ctx, appt),
        intent: "review_request",
        appointmentId: appt.id,
      });
      await svc.entities.Appointment.update(appt.id, { review_sent: true, followup_sent: true });
      await recordEvent(svc, {
        clinic_id: appt.clinic_id,
        event: "review_request",
        payload: { appointment_id: appt.id, phone: appt.phone },
      });
      result.reviews += 1;
    }
  }

  // 4) cold lead re-engagement: asked on WhatsApp, no booking, silent 48h+
  const convPage = await svc.entities.Conversation.filter(
    { reengaged_sent: { $ne: true } },
    { sort: "-updated_date", limit: 100 },
  );
  const conversations = Array.isArray(convPage) ? convPage : convPage.items || [];
  const convContexts = await clinicContexts(svc, conversations.map((c) => c.clinic_id));
  for (const conv of conversations) {
    const ctx = convContexts[conv.clinic_id];
    if (!ctx || !conv.last_inbound_at) continue;
    const lastMs = new Date(conv.last_inbound_at).getTime();
    if (!Number.isFinite(lastMs) || now - lastMs < 48 * 3600 * 1000) continue;
    const appts = await svc.entities.Appointment.filter(
      { clinic_id: conv.clinic_id, phone: conv.phone, status: { $in: ["pending", "confirmed", "rescheduled"] } },
      { limit: 1 },
    );
    const hasUpcoming = (Array.isArray(appts) ? appts : appts.items || []).length > 0;
    if (hasUpcoming) continue;
    await deliverMessage(svc, {
      clinic_id: conv.clinic_id,
      phone: conv.phone,
      body: coldLeadText(ctx),
      intent: "cold_lead_reengaged",
    });
    await svc.entities.Conversation.update(conv.id, { reengaged_sent: true });
    await recordEvent(svc, {
      clinic_id: conv.clinic_id,
      event: "cold_lead_reengaged",
      payload: { phone: conv.phone },
    });
    result.reengaged += 1;
  }

  return result;
}