import { secrets } from "base44:runtime";

function readSecret(name) {
  try {
    return secrets.get(name) || "";
  } catch {
    return "";
  }
}

function webhookUrl() {
  return readSecret("MAKE_WEBHOOK_URL") || readSecret("AUTOMATION_WEBHOOK_URL");
}

// Optional outbound webhook for automation tools (Make, n8n, Zapier...).
export async function notifyAutomation(event, payload = {}) {
  const url = webhookUrl();
  if (!url) return { skipped: true };
  const secret = readSecret("AUTOMATION_WEBHOOK_SECRET");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { "x-zednova-secret": secret } : {}),
      },
      body: JSON.stringify({ event, ...payload, at: new Date().toISOString() }),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false };
  }
}

// Single source of truth for automation events: always logged in AutomationEvent,
// and forwarded to the external webhook when one is configured.
export async function recordEvent(svc, { clinic_id = "", event, payload = {} }) {
  const hook = await notifyAutomation(event, { clinic_id, ...payload });
  const delivery_status = hook.skipped ? "skipped" : hook.ok ? "sent" : "failed";
  try {
    await svc.entities.AutomationEvent.create({
      clinic_id,
      event,
      payload_json: payload,
      delivery_status,
    });
  } catch {
    /* event logging must never break the main flow */
  }
  return { ok: true, delivery_status };
}