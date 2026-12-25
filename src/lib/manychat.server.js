// ManyChat public API helpers. Every call is tenant-scoped (body.clinic slug, default first active clinic)
// and goes through the same availability + booking core as the website and WhatsApp.
import { secrets } from "base44:runtime";
import { appointmentMs, formatDayLabel, formatTimeLabel } from "@/lib/whatsappConfig";

export function fail(status, code, ar, en) {
  return Response.json({ ok: false, error: ar, message_en: en, code }, { status });
}

export function checkMcKey(request) {
  let key = "";
  try {
    key = secrets.get("MC_SHARED_KEY") || "";
  } catch {
    key = "";
  }
  const given = request.headers.get("x-mc-key") || "";
  if (!key || given !== key) {
    return fail(401, "unauthorized", "مفتاح الربط غير صحيح أو غير موجود", "Missing or invalid x-mc-key");
  }
  return null;
}

export async function readJson(request) {
  try {
    const body = await request.json();
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

export function badJsonResponse() {
  return fail(400, "invalid_json", "صيغة الطلب غير صحيحة", "Invalid JSON body");
}

const toArray = (page) => (Array.isArray(page) ? page : page?.items || []);

async function clinicFrom(svc, body) {
  const { resolveClinic } = await import("@/lib/wa-inbound.server");
  const clinic = await resolveClinic(svc, { clinicSlug: String(body?.clinic || body?.clinic_slug || "") });
  if (!clinic) return { error: fail(404, "no_clinic", "لا توجد عيادة مرتبطة", "No clinic configured") };
  return { clinic };
}

function phoneError() {
  return fail(
    400,
    "invalid_phone",
    "الرقم غير صحيح، أرسل رقم جوال سعودي مثل 9665XXXXXXXX",
    "Invalid phone number, send a Saudi mobile like 9665XXXXXXXX",
  );
}

export async function listMcSlots(svc, body) {
  const { clinic, error } = await clinicFrom(svc, body);
  if (error) return error;
  const { availableSlots } = await import("@/lib/clinic.server");
  const count = Math.min(Math.max(Number(body?.count) || 5, 1), 10);
  const slots = await availableSlots(svc, clinic.id, { count });
  return {
    ok: true,
    clinic: clinic.slug,
    count: slots.length,
    slots: slots.map((s) => ({
      date: s.date,
      time: s.time,
      day: formatDayLabel(s.date),
      label: `${formatDayLabel(s.date)} — ${formatTimeLabel(s.time)}`,
    })),
  };
}

export async function bookMc(svc, body) {
  const { clinic, error } = await clinicFrom(svc, body);
  if (error) return error;
  const phone = String(body?.phone || "").replace(/\D/g, "");
  if (phone.length < 9) return phoneError();
  const service = String(body?.service || "").trim().slice(0, 120);
  if (!service) return fail(400, "missing_service", "الخدمة غير محددة", "Service is required");
  const { createBooking } = await import("@/lib/clinic.server");
  const res = await createBooking(svc, {
    clinic,
    phone,
    name: String(body?.name || "").trim().slice(0, 120) || "عميل ManyChat",
    service,
    date: String(body?.date || ""),
    time: String(body?.time || ""),
    source: "manychat",
    channel: "whatsapp",
  });
  if (!res.ok) return fail(res.code === "slot_taken" ? 409 : 400, res.code || "booking_failed", res.error, res.error);
  return {
    ok: true,
    appointment_id: res.appointment.id,
    date: res.appointment.date,
    time: res.appointment.time,
    service: res.appointment.service,
    status: res.appointment.status,
  };
}

export async function lookupMc(svc, body) {
  const { clinic, error } = await clinicFrom(svc, body);
  if (error) return error;
  const phone = String(body?.phone || "").replace(/\D/g, "");
  if (phone.length < 9) return phoneError();
  const { clinicAppointments, upcomingFrom } = await import("@/lib/clinic.server");
  const rows = await clinicAppointments(svc, clinic.id, { phone });
  const appt = upcomingFrom(rows);
  if (!appt) return { ok: true, appointment: null };
  return {
    ok: true,
    appointment: {
      id: appt.id,
      service: appt.service || "",
      date: appt.date,
      time: appt.time,
      status: appt.status,
      day: formatDayLabel(appt.date),
      label: `${formatDayLabel(appt.date)} — ${formatTimeLabel(appt.time)}`,
    },
  };
}

async function ownedAppointment(svc, clinic, body) {
  const phone = String(body?.phone || "").replace(/\D/g, "");
  const id = String(body?.appointment_id || "").trim();
  if (phone.length < 9) return { error: phoneError() };
  if (!id) return { error: fail(400, "missing_appointment", "رقم الموعد مطلوب", "appointment_id is required") };
  const appt = await svc.entities.Appointment.get(id).catch(() => null);
  if (!appt || appt.clinic_id !== clinic.id) {
    return { error: fail(404, "not_found", "الموعد غير موجود", "Appointment not found") };
  }
  if (!String(appt.phone || "").includes(phone.slice(-9))) {
    return {
      error: fail(403, "forbidden", "هذا الموعد لا يتبع لهذا الرقم", "This appointment does not belong to this phone"),
    };
  }
  return { appt };
}

export async function cancelMc(svc, body) {
  const { clinic, error } = await clinicFrom(svc, body);
  if (error) return error;
  const owned = await ownedAppointment(svc, clinic, body);
  if (owned.error) return owned.error;
  const appt = owned.appt;
  if (appt.status === "completed") {
    return fail(409, "already_completed", "لا يمكن إلغاء موعد مكتمل", "A completed appointment cannot be cancelled");
  }
  const updated = await svc.entities.Appointment.update(appt.id, { status: "cancelled" });
  const { recordEvent } = await import("@/lib/automation.server");
  await recordEvent(svc, {
    clinic_id: clinic.id,
    event: "booking_cancelled",
    payload: { appointment_id: appt.id, phone: appt.phone, source: "manychat" },
  });
  return { ok: true, appointment_id: updated.id, status: updated.status };
}

export async function rescheduleMc(svc, body) {
  const { clinic, error } = await clinicFrom(svc, body);
  if (error) return error;
  const owned = await ownedAppointment(svc, clinic, body);
  if (owned.error) return owned.error;
  const appt = owned.appt;
  if (!["pending", "confirmed", "rescheduled"].includes(appt.status || "pending")) {
    return fail(409, "not_active", "الموعد غير نشط، احجز موعداً جديداً", "Appointment is not active, please book a new one");
  }
  const { createBooking } = await import("@/lib/clinic.server");
  const res = await createBooking(svc, {
    clinic,
    phone: appt.phone,
    name: appt.patient_name || "",
    service: appt.service || "",
    date: String(body?.date || ""),
    time: String(body?.time || ""),
    source: "manychat",
    rescheduleId: appt.id,
  });
  if (!res.ok) return fail(res.code === "slot_taken" ? 409 : 400, res.code || "reschedule_failed", res.error, res.error);
  return {
    ok: true,
    appointment_id: res.appointment.id,
    date: res.appointment.date,
    time: res.appointment.time,
    status: res.appointment.status,
  };
}

export function mcHealth() {
  return { ok: true, service: "zednova-manychat", time: new Date().toISOString() };
}

export { appointmentMs };