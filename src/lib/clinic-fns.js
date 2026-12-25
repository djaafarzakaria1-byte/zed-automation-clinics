import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";
import { addDaysISO, formatDayLabel, formatTimeLabel, isoDate, riyadhDate } from "@/lib/whatsappConfig";
import { DEMO_PHONE } from "@/lib/demoPhone";

const STATUSES = ["pending", "confirmed", "rescheduled", "cancelled", "completed", "no_show"];
const LEAD_STATUSES = ["new", "contacted", "demo_sent", "meeting", "paid"];

const toArray = (page) => (Array.isArray(page) ? page : page?.items || []);
const svcOf = (context) => context.getBase44().asServiceRole;

function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}

async function requireAdmin(context) {
  if (context.user?.role !== "admin") throw httpError(403, "forbidden");
}

function phoneVariants(raw) {
  const d = String(raw || "").replace(/\D/g, "");
  if (!d) return [];
  const out = new Set([d]);
  if (d.startsWith("0")) out.add(`966${d.slice(1)}`);
  if (d.startsWith("966")) out.add(`0${d.slice(3)}`);
  return [...out];
}

const DEMO_VARIANTS = phoneVariants(DEMO_PHONE);

async function clinicFor(svc, slug, pin) {
  const { getClinicBySlug } = await import("@/lib/clinic.server");
  const clinic = await getClinicBySlug(svc, slug);
  if (!clinic) throw httpError(404, "not_found");
  if (!clinic.admin_pin || String(pin || "") !== String(clinic.admin_pin)) throw httpError(401, "unauthorized");
  return clinic;
}

async function clinicAppointment(svc, clinicId, id) {
  const appt = await svc.entities.Appointment.get(id).catch((error) => {
    if (error?.status === 404) return null;
    throw error;
  });
  if (!appt || appt.clinic_id !== clinicId) throw httpError(404, "not_found");
  return appt;
}

// ============ PUBLIC: clinic website ============

export const getClinicSite = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const { getClinicBySlug, clinicPublic, loadClinicContent } = await import("@/lib/clinic.server");
    const clinic = await getClinicBySlug(svc, data.slug);
    if (!clinic) return null;
    const content = await loadClinicContent(svc, clinic.id);
    return { clinic: clinicPublic(clinic), content };
  });

export const bookClinicAppointment = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z.string().min(1).max(80),
      full_name: z.string().min(1).max(120),
      phone: z.string().min(5).max(30),
      service: z.string().max(120).optional(),
      date: z.string().max(20).optional(),
      time: z.string().max(10).optional(),
      notes: z.string().max(500).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const { getClinicBySlug, createBooking } = await import("@/lib/clinic.server");
    const clinic = await getClinicBySlug(svc, data.slug);
    if (!clinic) return { ok: false, error: "العيادة غير موجودة" };
    const res = await createBooking(svc, {
      clinic,
      phone: data.phone,
      name: data.full_name.trim(),
      service: (data.service || "").trim(),
      date: data.date || "",
      time: data.time || "",
      source: "web",
      notes: data.notes || "",
      channel: "web",
    });
    if (!res.ok) return { ok: false, error: res.error };
    return {
      ok: true,
      appointmentId: res.appointment?.id || "",
      date: res.appointment?.date || "",
      time: res.appointment?.time || "",
      dayLabel: formatDayLabel(res.appointment?.date),
      timeLabel: formatTimeLabel(res.appointment?.time),
    };
  });

// Public demo simulator (sandbox only, never writes to real records).
export const simulateClinicDemo = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z.string().min(1).max(80),
      body: z.string().min(1).max(1000),
      history: z
        .array(z.object({ direction: z.enum(["in", "out"]), body: z.string().max(1200) }))
        .max(10)
        .optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const { getClinicBySlug } = await import("@/lib/clinic.server");
    const clinic = await getClinicBySlug(svc, data.slug);
    if (!clinic) return { replies: [], intent: "no_clinic", needs_human: false };
    const { runClinicAgent } = await import("@/lib/clinic-agent.server");
    const res = await runClinicAgent(svc, {
      clinic,
      phone: DEMO_PHONE,
      body: data.body,
      name: "ضيف تجريبي",
      sandbox: true,
      history: data.history || [],
      channel: "simulator",
    });
    return { replies: res.replies || [], intent: res.intent || "", needs_human: Boolean(res.needs_human) };
  });

// ============ CLINIC CONSOLE (slug + pin) ============

export const verifyClinicAdmin = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().min(1).max(80), pin: z.string().min(1).max(40) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const { clinicPublic } = await import("@/lib/clinic.server");
    return { ok: true, clinic: clinicPublic(clinic) };
  });

export const listClinicAppointments = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().max(80), pin: z.string().max(40) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const page = await svc.entities.Appointment.filter({ clinic_id: clinic.id }, { sort: "date", limit: 300 });
    return toArray(page).sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  });

export const updateClinicAppointmentStatus = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z.string().max(80),
      pin: z.string().max(40),
      id: z.string().min(1).max(80),
      status: z.enum(STATUSES),
    }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const appt = await clinicAppointment(svc, clinic.id, data.id);
    const updated = await svc.entities.Appointment.update(appt.id, { status: data.status });
    const { recordEvent } = await import("@/lib/automation.server");
    await recordEvent(svc, {
      clinic_id: clinic.id,
      event: data.status === "cancelled" ? "booking_cancelled" : "booking_created",
      payload: { appointment_id: appt.id, phone: appt.phone, status: data.status },
    });
    return updated;
  });

function reminderBody(ctx, appt) {
  const name = appt.patient_name ? ` ${appt.patient_name}` : "";
  return `تذكير بموعدك${name} في ${ctx.nameAr}:\nالخدمة: ${appt.service || "—"}\nالموعد: ${formatDayLabel(appt.date)} — ${formatTimeLabel(appt.time)}\nالعنوان: ${ctx.addressAr || ""}\nإذا تبغى تأجل أو تلغي، اكتب لنا هنا.`;
}

function followupBody(ctx, appt) {
  const name = appt.patient_name ? ` ${appt.patient_name}` : "";
  return `هلا${name} 👋\nنتمنى زيارتك في ${ctx.nameAr} كانت موفقة.\nإذا عندك أي استفسار أو تبغى تحجز موعد متابعة، اكتب لنا هنا.`;
}

export const sendClinicReminder = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().max(80), pin: z.string().max(40), id: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const appt = await clinicAppointment(svc, clinic.id, data.id);
    const { loadClinicContext, normalizePhone } = await import("@/lib/clinic.server");
    const { deliverMessage } = await import("@/lib/whatsapp-outbox.server");
    const { recordEvent } = await import("@/lib/automation.server");
    const ctx = await loadClinicContext(svc, clinic);
    const res = await deliverMessage(svc, {
      clinic_id: clinic.id,
      phone: normalizePhone(appt.phone),
      body: reminderBody(ctx, appt),
      intent: "reminder",
      appointmentId: appt.id,
    });
    await svc.entities.Appointment.update(appt.id, { reminder_sent: true });
    await recordEvent(svc, {
      clinic_id: clinic.id,
      event: "reminder_due",
      payload: { appointment_id: appt.id, phone: appt.phone, manual: true },
    });
    return { status: res.status };
  });

export const sendClinicFollowup = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().max(80), pin: z.string().max(40), id: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const appt = await clinicAppointment(svc, clinic.id, data.id);
    const { loadClinicContext, normalizePhone } = await import("@/lib/clinic.server");
    const { deliverMessage } = await import("@/lib/whatsapp-outbox.server");
    const ctx = await loadClinicContext(svc, clinic);
    const res = await deliverMessage(svc, {
      clinic_id: clinic.id,
      phone: normalizePhone(appt.phone),
      body: followupBody(ctx, appt),
      intent: "followup",
      appointmentId: appt.id,
    });
    await svc.entities.Appointment.update(appt.id, { followup_sent: true });
    return { status: res.status };
  });

export const listClinicMessages = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().max(80), pin: z.string().max(40) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const page = await svc.entities.MessageLog.filter(
      { clinic_id: clinic.id, phone: { $nin: DEMO_VARIANTS } },
      { sort: "-created_date", limit: 300 },
    );
    return toArray(page);
  });

export const deleteClinicMessage = createServerFn({ method: "POST" })
  .validator(
    z.object({ slug: z.string().max(80), pin: z.string().max(40), id: z.string().min(1).max(80) }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const row = await svc.entities.MessageLog.get(data.id).catch(() => null);
    if (!row || row.clinic_id !== clinic.id) throw httpError(404, "not_found");
    await svc.entities.MessageLog.delete(data.id);
    return { ok: true };
  });

export const deleteClinicConversation = createServerFn({ method: "POST" })
  .validator(
    z.object({ slug: z.string().max(80), pin: z.string().max(40), phone: z.string().min(3).max(30) }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const page = await svc.entities.MessageLog.filter(
      { clinic_id: clinic.id, phone: { $in: phoneVariants(data.phone) } },
      { limit: 300 },
    );
    const rows = toArray(page);
    for (const row of rows) await svc.entities.MessageLog.delete(row.id);
    return { deleted: rows.length };
  });

export const clearClinicMessages = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().max(80), pin: z.string().max(40) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const page = await svc.entities.MessageLog.filter(
      { clinic_id: clinic.id, phone: { $nin: DEMO_VARIANTS } },
      { limit: 300 },
    );
    const rows = toArray(page);
    for (const row of rows) await svc.entities.MessageLog.delete(row.id);
    return { deleted: rows.length };
  });

async function syncStructured(svc, clinicId, sectionKey, content) {
  const items = Array.isArray(content?.items) ? content.items : [];
  try {
    if (sectionKey === "doctors") {
      const old = toArray(await svc.entities.Doctor.filter({ clinic_id: clinicId }, { limit: 100 }));
      for (const row of old) await svc.entities.Doctor.delete(row.id);
      if (items.length) {
        await svc.entities.Doctor.bulkCreate(
          items.map((d) => ({
            clinic_id: clinicId,
            name: d.name || "",
            name_en: d.nameEn || "",
            specialty: d.role || "",
            specialty_en: d.roleEn || "",
            photo: d.image || "",
            active: true,
          })),
        );
      }
    }
    if (sectionKey === "faq") {
      const old = toArray(await svc.entities.FaqItem.filter({ clinic_id: clinicId }, { limit: 100 }));
      for (const row of old) await svc.entities.FaqItem.delete(row.id);
      if (items.length) {
        await svc.entities.FaqItem.bulkCreate(
          items.map((f, i) => ({
            clinic_id: clinicId,
            question: f.q || "",
            question_en: f.qEn || "",
            answer: f.a || "",
            answer_en: f.aEn || "",
            sort: i,
          })),
        );
      }
    }
    if (sectionKey === "results") {
      const old = toArray(
        await svc.entities.GalleryItem.filter({ clinic_id: clinicId, kind: "before_after" }, { limit: 100 }),
      );
      for (const row of old) await svc.entities.GalleryItem.delete(row.id);
      if (items.length) {
        await svc.entities.GalleryItem.bulkCreate(
          items.map((r) => ({
            clinic_id: clinicId,
            kind: "before_after",
            category: ["skin", "laser", "dental"].includes(r.category) ? r.category : "other",
            label: r.label || "",
            label_en: r.labelEn || "",
            before: r.before || "",
            after: r.after || "",
            active: true,
          })),
        );
      }
    }
    if (sectionKey === "visitors") {
      const old = toArray(
        await svc.entities.GalleryItem.filter({ clinic_id: clinicId, kind: "visitor" }, { limit: 100 }),
      );
      for (const row of old) await svc.entities.GalleryItem.delete(row.id);
      if (items.length) {
        await svc.entities.GalleryItem.bulkCreate(
          items.map((v) => ({
            clinic_id: clinicId,
            kind: "visitor",
            category: "other",
            label: v.name || "",
            label_en: v.nameEn || "",
            media: v.image || "",
            active: true,
          })),
        );
      }
    }
    if (sectionKey === "brand") {
      const services = Array.isArray(content?.specialtiesAr) ? content.specialtiesAr : [];
      const old = toArray(await svc.entities.Service.filter({ clinic_id: clinicId }, { limit: 100 }));
      for (const row of old) await svc.entities.Service.delete(row.id);
      if (services.length) {
        const en = Array.isArray(content?.specialtiesEn) ? content.specialtiesEn : [];
        await svc.entities.Service.bulkCreate(
          services.map((name, i) => ({
            clinic_id: clinicId,
            name,
            name_en: en[i] || "",
            active: true,
          })),
        );
      }
    }
  } catch (error) {
    console.log("syncStructured failed:", String(error?.message || error));
  }
}

export const saveClinicSection = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z.string().max(80),
      pin: z.string().max(40),
      section_key: z.string().min(1).max(40),
      content_json: z.any(),
    }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const found = toArray(
      await svc.entities.SiteContent.filter(
        { clinic_id: clinic.id, section_key: data.section_key },
        { limit: 1 },
      ),
    );
    let saved;
    if (found[0]) {
      saved = await svc.entities.SiteContent.update(found[0].id, {
        content_json: data.content_json,
        locale: "ar",
      });
    } else {
      saved = await svc.entities.SiteContent.create({
        clinic_id: clinic.id,
        section_key: data.section_key,
        locale: "ar",
        content_json: data.content_json,
      });
    }
    await syncStructured(svc, clinic.id, data.section_key, data.content_json);
    return saved;
  });

export const clinicAgentStatus = createServerFn({ method: "POST" })
  .validator(z.object({ slug: z.string().max(80), pin: z.string().max(40) }))
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    await clinicFor(svc, data.slug, data.pin);
    const { aiConfigured } = await import("@/lib/ai.server");
    const { providerConfigured } = await import("@/lib/whatsapp-outbox.server");
    return {
      aiReady: true,
      provider: providerConfigured(),
      model: aiConfigured() ? "gemini-2.0-flash" : "gateway",
    };
  });

// Admin-mode simulator: real clinic engine, writes to Patient/Appointment/MessageLog.
export const simulateClinicAgent = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z.string().max(80),
      pin: z.string().max(40),
      phone: z.string().min(5).max(30),
      body: z.string().min(1).max(1000),
      name: z.string().max(80).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const clinic = await clinicFor(svc, data.slug, data.pin);
    const { runClinicAgent } = await import("@/lib/clinic-agent.server");
    return runClinicAgent(svc, {
      clinic,
      phone: data.phone,
      body: data.body,
      name: data.name || "",
      channel: "simulator",
    });
  });

// ============ AGENCY (signed-in admin only) ============

export const createAgencyLead = createServerFn({ method: "POST" })
  .validator(
    z.object({
      name: z.string().min(1).max(120),
      whatsapp: z.string().max(40).optional(),
      service: z.string().max(120).optional(),
      notes: z.string().max(500).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const svc = svcOf(context);
    const lead = await svc.entities.AgencyLead.create({
      name: data.name.trim(),
      whatsapp: data.whatsapp || "",
      service: data.service || "",
      notes: data.notes || "",
      status: "new",
      source: "website",
    });
    const { recordEvent } = await import("@/lib/automation.server");
    await recordEvent(svc, { event: "agency_lead_created", payload: { lead_id: lead.id, name: lead.name } });
    return { ok: true, leadId: lead.id };
  });

export const listAgencyLeads = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    return toArray(await svc.entities.AgencyLead.list({ sort: "-created_date", limit: 300 }));
  });

export const saveAgencyLead = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      id: z.string().max(80).optional(),
      patch: z.object({
        name: z.string().min(1).max(160).optional(),
        contact_name: z.string().max(120).optional(),
        whatsapp: z.string().max(40).optional(),
        instagram: z.string().max(80).optional(),
        status: z.enum(LEAD_STATUSES).optional(),
        service: z.string().max(120).optional(),
        notes: z.string().max(1000).optional(),
        demo_date: z.string().max(40).optional(),
      }),
    }),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    if (data.id) return svc.entities.AgencyLead.update(data.id, data.patch);
    return svc.entities.AgencyLead.create({ status: "new", ...data.patch });
  });

export const deleteAgencyLead = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ id: z.string().min(1).max(80) }))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    await svcOf(context).entities.AgencyLead.delete(data.id);
    return { ok: true };
  });

export const listClinics = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    const rows = toArray(await svc.entities.Clinic.list({ sort: "-created_date", limit: 200 }));
    return rows.map((c) => ({
      id: c.id,
      name: c.name,
      name_en: c.name_en || "",
      slug: c.slug,
      logo: c.logo || "",
      phone: c.phone || "",
      whatsapp_number: c.whatsapp_number || "",
      status: c.status || "lead",
      subscription_status: c.subscription_status || "none",
      plan_price: c.plan_price || 0,
      monthly_fee: c.monthly_fee || 0,
      setup_paid_1: Boolean(c.setup_paid_1),
      setup_paid_2: Boolean(c.setup_paid_2),
      first_month_free: Boolean(c.first_month_free),
      notes: c.notes || "",
    }));
  });

export const updateClinicTenant = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      id: z.string().min(1).max(80),
      patch: z.object({
        name: z.string().max(160).optional(),
        name_en: z.string().max(160).optional(),
        phone: z.string().max(40).optional(),
        whatsapp_number: z.string().max(40).optional(),
        address: z.string().max(300).optional(),
        status: z.enum(["lead", "trial", "active", "paused"]).optional(),
        subscription_status: z.enum(["none", "trial", "active", "past_due", "cancelled"]).optional(),
        plan_price: z.number().optional(),
        monthly_fee: z.number().optional(),
        setup_paid_1: z.boolean().optional(),
        setup_paid_2: z.boolean().optional(),
        first_month_free: z.boolean().optional(),
        notes: z.string().max(1000).optional(),
        admin_pin: z.string().min(4).max(20).optional(),
        domain: z.string().max(120).optional(),
      }),
    }),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    return svcOf(context).entities.Clinic.update(data.id, data.patch);
  });

// One-click demo clinic generator: creates the tenant + seeds content + services + doctors.
export const createClinicDemo = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      name: z.string().min(1).max(120),
      name_en: z.string().max(120).optional(),
      logo: z.string().max(500).optional(),
      phone: z.string().max(40).optional(),
      whatsapp_number: z.string().max(40).optional(),
      address: z.string().max(300).optional(),
      hours: z.array(z.string().max(120)).max(8).optional(),
      services: z.array(z.string().max(80)).max(12).optional(),
      doctors: z.array(z.string().max(80)).max(10).optional(),
      pin: z.string().min(4).max(12),
      status: z.enum(["lead", "trial", "active", "paused"]).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    const { slugify } = await import("@/lib/clinic.server");
    const { discoverySections } = await import("@/lib/clinic-seed.server");

    const base = slugify(data.name_en || data.name);
    let slug = base;
    for (let i = 2; i < 30; i += 1) {
      const taken = toArray(await svc.entities.Clinic.filter({ slug }, { limit: 1 })).length > 0;
      if (!taken) break;
      slug = `${base}-${i}`;
    }

    const clinic = await svc.entities.Clinic.create({
      name: data.name.trim(),
      name_en: (data.name_en || data.name).trim(),
      slug,
      logo: data.logo || "",
      phone: data.phone || "",
      whatsapp_number: data.whatsapp_number || data.phone || "",
      address: data.address || "",
      status: data.status || "trial",
      subscription_status: "trial",
      timezone: "Asia/Riyadh",
      first_month_free: true,
      admin_pin: data.pin,
      plan_price: 1500,
      monthly_fee: 150,
    });

    const sections = discoverySections({
      name: data.name.trim(),
      nameEn: data.name_en,
      logo: data.logo,
      phone: data.phone,
      whatsapp: data.whatsapp_number || data.phone,
      address: data.address,
      hours: data.hours || [],
      services: data.services || [],
    });
    await svc.entities.SiteContent.bulkCreate(
      sections.map((row) => ({ clinic_id: clinic.id, locale: "ar", ...row })),
    );

    if ((data.services || []).length) {
      await svc.entities.Service.bulkCreate(
        data.services.map((name) => ({ clinic_id: clinic.id, name, active: true })),
      );
    }
    if ((data.doctors || []).length) {
      await svc.entities.Doctor.bulkCreate(
        data.doctors.map((name) => ({ clinic_id: clinic.id, name, active: true })),
      );
    }

    return {
      ok: true,
      slug,
      clinicId: clinic.id,
      siteUrl: `/c/${slug}`,
      adminUrl: `/admin/${slug}`,
      pin: data.pin,
    };
  });

// One-time seed for the existing Levantalo clinic (migrates legacy content rows).
export const seedLevantalClinic = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ pin: z.string().min(4).max(12).optional() }))
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    const { getClinicBySlug } = await import("@/lib/clinic.server");
    const { levantalSeedSections, LEGACY_KEY_MAP, normalizeLegacyValue } = await import(
      "@/lib/clinic-seed.server"
    );

    let clinic = await getClinicBySlug(svc, "levantalo");
    if (!clinic) {
      clinic = await svc.entities.Clinic.create({
        name: "عيادات ليفنتالو",
        name_en: "Levantalo Clinics",
        slug: "levantalo",
        phone: "+966 11 240 2229",
        whatsapp_number: "+966 11 240 2229",
        address: "مجمع أوركيد سنتر، حي الصحافة، الرياض 13321",
        status: "active",
        subscription_status: "active",
        timezone: "Asia/Riyadh",
        admin_pin: data.pin || "Levantalo2026",
      });
    }

    const existing = toArray(await svc.entities.SiteContent.filter({ clinic_id: clinic.id }, { limit: 60 }));
    const have = new Set(existing.map((r) => r.section_key));
    const seeds = levantalSeedSections();

    // Migrate legacy rows (key/value) when present.
    const legacy = toArray(await svc.entities.SiteContent.list({ limit: 100 }));
    const migrated = {};
    for (const row of legacy) {
      if (!row.key || !LEGACY_KEY_MAP[row.key] || row.clinic_id) continue;
      const sectionKey = LEGACY_KEY_MAP[row.key];
      const value = normalizeLegacyValue(sectionKey, row.value);
      if (value) migrated[sectionKey] = value;
    }

    let created = 0;
    for (const seed of seeds) {
      if (have.has(seed.section_key)) continue;
      await svc.entities.SiteContent.create({
        clinic_id: clinic.id,
        locale: "ar",
        section_key: seed.section_key,
        content_json: migrated[seed.section_key] || seed.content_json,
      });
      created += 1;
    }

    return { ok: true, clinicId: clinic.id, slug: clinic.slug, created };
  });

export const listAllAppointments = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({
      status: z.string().max(20).optional(),
      dateFrom: z.string().max(20).optional(),
      dateTo: z.string().max(20).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    const query = {};
    if (data.status && data.status !== "all") query.status = data.status;
    if (data.dateFrom || data.dateTo) {
      query.date = {};
      if (data.dateFrom) query.date.$gte = data.dateFrom;
      if (data.dateTo) query.date.$lte = data.dateTo;
    }
    const rows = toArray(await svc.entities.Appointment.filter(query, { sort: "date", limit: 300 }));
    const clinics = toArray(await svc.entities.Clinic.list({ limit: 200 }));
    const byId = {};
    for (const c of clinics) byId[c.id] = c;
    return rows
      .map((a) => ({
        ...a,
        clinic_name: byId[a.clinic_id]?.name || "—",
        clinic_slug: byId[a.clinic_id]?.slug || "",
      }))
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  });

export const updateAppointmentStatus = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(
    z.object({ id: z.string().min(1).max(80), status: z.enum(STATUSES) }),
  )
  .handler(async ({ data, context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    const appt = await svc.entities.Appointment.update(data.id, { status: data.status });
    const { recordEvent } = await import("@/lib/automation.server");
    await recordEvent(svc, {
      clinic_id: appt.clinic_id || "",
      event: data.status === "cancelled" ? "booking_cancelled" : "booking_created",
      payload: { appointment_id: appt.id, status: data.status, manual: true },
    });
    return appt;
  });

export const getBookingStats = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    await requireAdmin(context);
    const svc = svcOf(context);
    const today = isoDate(riyadhDate());
    const weekEnd = isoDate(addDaysISO(today, 6));
    const rows = toArray(await svc.entities.Appointment.list({ sort: "-date", limit: 500 }));
    const active = (a) => !["cancelled", "no_show"].includes(a.status || "pending");
    return {
      today: rows.filter((a) => a.date === today && active(a)).length,
      week: rows.filter((a) => a.date >= today && a.date <= weekEnd && active(a)).length,
      pending: rows.filter((a) => (a.status || "pending") === "pending").length,
      confirmed: rows.filter((a) => a.status === "confirmed").length,
      completed: rows.filter((a) => a.status === "completed").length,
      total: rows.length,
    };
  });