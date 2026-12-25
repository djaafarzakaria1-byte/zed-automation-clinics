// Shared multi-tenant clinic core (server only).
// Every booking, slot check, patient upsert and content read goes through here so that
// the website, simulator, WhatsApp webhooks and ManyChat all write the same records.
import {
  appointmentMs,
  formatDayLabel,
  formatTimeLabel,
  isoDate,
  openHours,
  riyadhDate,
  slotCandidates,
} from "@/lib/whatsappConfig";

export function normalizePhone(raw) {
  let d = String(raw || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (!d.startsWith("966")) {
    if (d.startsWith("0")) d = `966${d.slice(1)}`;
    else if (d.length === 9 && d.startsWith("5")) d = `966${d}`;
  }
  return d;
}

export function phoneVariants(phone) {
  const d = normalizePhone(phone);
  if (!d) return [];
  const out = new Set([d]);
  if (d.startsWith("966")) out.add(`0${d.slice(3)}`);
  return [...out];
}

export function slugify(value) {
  const base = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `clinic-${Date.now().toString(36)}`;
}

const toArray = (page) => (Array.isArray(page) ? page : page?.items || []);

export async function getClinicBySlug(svc, slug) {
  const page = await svc.entities.Clinic.filter({ slug: String(slug || "").trim() }, { limit: 1 });
  return toArray(page)[0] || null;
}

export async function getClinicById(svc, id) {
  if (!id) return null;
  return svc.entities.Clinic.get(id).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
}

// Public fields only: never leaks the admin PIN or agency notes.
export function clinicPublic(clinic) {
  if (!clinic) return null;
  return {
    id: clinic.id,
    name: clinic.name || "",
    name_en: clinic.name_en || "",
    slug: clinic.slug || "",
    logo: clinic.logo || "",
    phone: clinic.phone || "",
    whatsapp_number: clinic.whatsapp_number || "",
    address: clinic.address || "",
    timezone: clinic.timezone || "Asia/Riyadh",
    status: clinic.status || "lead",
  };
}

export async function loadClinicContent(svc, clinicId) {
  const page = await svc.entities.SiteContent.filter({ clinic_id: clinicId }, { limit: 60 });
  const map = {};
  for (const row of toArray(page)) {
    if (row.section_key) map[row.section_key] = row.content_json || {};
  }
  return map;
}

// Merged clinic context used by the bot, the engine and message templates.
export function buildClinicContext(clinic, content = {}) {
  const brand = content.brand || {};
  const servicesFromContent = (content.services?.items || content.offers?.items || [])
    .map((s) => s.name || s.title)
    .filter(Boolean);
  const specialtiesAr = Array.isArray(brand.specialtiesAr) ? brand.specialtiesAr : [];
  const services = specialtiesAr.length ? specialtiesAr : servicesFromContent;
  return {
    clinic_id: clinic?.id || "",
    slug: clinic?.slug || "",
    nameAr: brand.nameAr || clinic?.name || "",
    nameEn: brand.nameEn || clinic?.name_en || clinic?.name || "",
    name: brand.nameAr || clinic?.name || "",
    eyebrow: brand.eyebrow || "",
    phone: brand.phone || clinic?.phone || "",
    whatsapp: clinic?.whatsapp_number || brand.phone || clinic?.phone || "",
    addressAr: brand.addressAr || clinic?.address || "",
    addressEn: brand.addressEn || "",
    address: brand.addressAr || clinic?.address || "",
    mapUrl: brand.mapUrl || "",
    mapQuery: brand.mapQuery || "",
    hoursAr: Array.isArray(brand.hoursAr) ? brand.hoursAr : [],
    hoursEn: Array.isArray(brand.hoursEn) ? brand.hoursEn : [],
    hoursText: (Array.isArray(brand.hoursAr) ? brand.hoursAr : []).join("\n"),
    amenitiesAr: Array.isArray(brand.amenitiesAr) ? brand.amenitiesAr : [],
    specialtiesAr,
    specialtiesEn: Array.isArray(brand.specialtiesEn) ? brand.specialtiesEn : [],
    services,
    rating: brand.rating || "",
    reviews: brand.reviews || "",
    instagram: brand.instagram || "",
    tiktok: brand.tiktok || "",
    badgeAr: brand.badgeAr || "",
    badgeEn: brand.badgeEn || "",
    brand,
  };
}

// Full clinic context loaded from the database (clinic + its content).
export async function loadClinicContext(svc, clinic) {
  const content = await loadClinicContent(svc, clinic.id);
  return buildClinicContext(clinic, content);
}

export async function clinicAppointments(svc, clinicId, { phone = "" } = {}) {
  const query = { clinic_id: clinicId };
  if (phone) query.phone = { $in: phoneVariants(phone) };
  const page = await svc.entities.Appointment.filter(query, { sort: "date", limit: 300 });
  return toArray(page);
}

export function upcomingFrom(rows) {
  const now = Date.now();
  return (
    rows
      .filter((a) => ["pending", "confirmed", "rescheduled"].includes(a.status || "pending"))
      .filter((a) => {
        const ts = appointmentMs(a.date, a.time);
        return ts !== null && ts >= now - 3 * 3600 * 1000;
      })
      .sort((a, b) => (appointmentMs(a.date, a.time) || 0) - (appointmentMs(b.date, b.time) || 0))[0] || null
  );
}

export function slotLabel(slot) {
  return `${formatDayLabel(slot.date)} — ${formatTimeLabel(slot.time)}`;
}

export async function availableSlots(svc, clinicId, { count = 5, excludeId = "" } = {}) {
  const todayIso = isoDate(riyadhDate());
  const rows = await clinicAppointments(svc, clinicId);
  const booked = rows
    .filter(
      (a) =>
        a.id !== excludeId &&
        a.date &&
        a.date >= todayIso &&
        ["pending", "confirmed", "rescheduled"].includes(a.status || "pending"),
    )
    .map((a) => `${a.date} ${String(a.time || "00:00").slice(0, 5)}`);
  return slotCandidates(booked, count).map((s) => ({ ...s, label: slotLabel(s) }));
}

export function validDate(value) {
  const v = String(value || "").trim();
  const masked = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (masked) return `${masked[3]}-${masked[2]}-${masked[1]}`;
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
}

export function validTime(value) {
  const v = String(value || "").trim();
  return /^\d{2}:\d{2}$/.test(v) ? v : "";
}

// Single availability check used by every booking channel.
export async function checkSlotAvailable(svc, clinicId, { date, time, excludeId = "" }) {
  const d = validDate(date);
  const t = validTime(time);
  if (!d || !t) return { ok: false, error: "التاريخ أو الوقت غير صحيح", code: "invalid_slot" };
  const todayIso = isoDate(riyadhDate());
  if (d < todayIso) return { ok: false, error: "التاريخ في الماضي", code: "past_date" };
  const hour = Number(t.split(":")[0]);
  const [day] = d.split("-").map(Number);
  const dow = new Date(Date.UTC(day, 0, 1)).getUTCDay();
  const hours = openHours(dow);
  if (!hours || hour < hours[0] || hour >= hours[1]) {
    return { ok: false, error: "الوقت خارج ساعات الدوام", code: "outside_hours" };
  }
  const rows = await clinicAppointments(svc, clinicId);
  const clash = rows.find(
    (a) =>
      a.id !== excludeId &&
      a.date === d &&
      String(a.time || "").slice(0, 5) === t &&
      ["pending", "confirmed", "rescheduled"].includes(a.status || "pending"),
  );
  if (clash) return { ok: false, error: "الموعد محجوز", code: "slot_taken" };
  return { ok: true };
}

export async function upsertPatient(svc, { clinic_id, phone, name, service, source = "web" }) {
  const page = await svc.entities.Patient.filter(
    { clinic_id, phone: { $in: phoneVariants(phone) } },
    { limit: 1 },
  );
  const existing = toArray(page)[0];
  if (existing) {
    return svc.entities.Patient.update(existing.id, {
      full_name: name || existing.full_name || "",
      service: service || existing.service || "",
    });
  }
  return svc.entities.Patient.create({
    clinic_id,
    phone: normalizePhone(phone),
    full_name: name || "مريض واتساب",
    service: service || "",
    source,
  });
}

function startsAtIso(date, time) {
  if (!date || !time) return "";
  // Riyadh is UTC+3 all year.
  const [y, m, d] = date.split("-").map(Number);
  const [h, mi] = time.split(":").map(Number);
  const utc = Date.UTC(y, m - 1, d, h - 3, mi, 0, 0);
  return new Date(utc).toISOString();
}

// THE single booking path. Used by: website forms, WhatsApp agent, rule engine,
// ManyChat routes and webhooks. Validates availability, writes Patient + Appointment,
// logs an optional MessageLog row and emits an AutomationEvent.
export async function createBooking(
  svc,
  {
    clinic,
    phone: rawPhone,
    name = "",
    service = "",
    date = "",
    time = "",
    source = "web",
    notes = "",
    channel = "",
    rescheduleId = "",
    skipSlotCheck = false,
  },
) {
  const phone = normalizePhone(rawPhone);
  if (!phone || phone.length < 9) {
    return { ok: false, error: "الرقم غير صحيح", code: "invalid_phone" };
  }
  const d = validDate(date);
  const t = validTime(time);
  if (!rescheduleId && (!d || !t)) {
    return { ok: false, error: "التاريخ أو الوقت مطلوب", code: "invalid_slot" };
  }
  if (!skipSlotCheck && d && t) {
    const check = await checkSlotAvailable(svc, clinic.id, { date: d, time: t, excludeId: rescheduleId });
    if (!check.ok) return check;
  }

  const patient = await upsertPatient(svc, {
    clinic_id: clinic.id,
    phone,
    name,
    service,
    source,
  });

  if (rescheduleId) {
    const updated = await svc.entities.Appointment.update(rescheduleId, {
      date: d,
      time: t,
      starts_at: startsAtIso(d, t),
      status: "rescheduled",
      service: service || undefined,
      reminder_sent: false,
      followup_sent: false,
      no_show_sent: false,
      review_sent: false,
    });
    await recordEventSafe(svc, {
      clinic_id: clinic.id,
      event: "booking_rescheduled",
      payload: { appointment_id: rescheduleId, phone, date: d, time: t, source },
    });
    return { ok: true, appointment: updated, patient };
  }

  const appointment = await svc.entities.Appointment.create({
    clinic_id: clinic.id,
    patient_id: patient?.id || "",
    patient_name: name || patient?.full_name || "",
    phone,
    service,
    date: d,
    time: t,
    starts_at: startsAtIso(d, t),
    status: "pending",
    source,
    notes,
    reminder_sent: false,
    followup_sent: false,
    no_show_sent: false,
    review_sent: false,
  });

  if (channel) {
    try {
      await svc.entities.MessageLog.create({
        clinic_id: clinic.id,
        patient_id: patient?.id || "",
        appointment_id: appointment?.id || "",
        phone,
        direction: "in",
        channel,
        body: `حجز موعد: ${service || "—"} — ${d} ${t}`,
        intent: "booking",
        status: "received",
        meta_json: { source, slug: clinic.slug },
      });
    } catch {
      /* logging must never break a booking */
    }
  }

  await recordEventSafe(svc, {
    clinic_id: clinic.id,
    event: "booking_created",
    payload: { appointment_id: appointment?.id || "", phone, service, date: d, time: t, source },
  });

  return { ok: true, appointment, patient };
}

async function recordEventSafe(svc, args) {
  try {
    const { recordEvent } = await import("@/lib/automation.server");
    await recordEvent(svc, args);
  } catch {
    /* ignore */
  }
}