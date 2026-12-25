// Agency copilot: internal only (admin). Uses AgencyLead + clinic tenants + bookings.
import { runAgencyCopilot } from "@/lib/ai.server";

const toArray = (page) => (Array.isArray(page) ? page : page?.items || []);

export async function askAgencyBrain(svc, question) {
  const [leadPage, clinicPage, apptPage] = await Promise.all([
    svc.entities.AgencyLead.list({ sort: "-created_date", limit: 200 }),
    svc.entities.Clinic.list({ sort: "-created_date", limit: 200 }),
    svc.entities.Appointment.list({ sort: "-created_date", limit: 300 }),
  ]);
  const leads = toArray(leadPage);
  const clinics = toArray(clinicPage);
  const appts = toArray(apptPage);

  const counts = {};
  for (const lead of leads) {
    const s = lead.status || "new";
    counts[s] = (counts[s] || 0) + 1;
  }
  const leadsSummary = leads.length
    ? leads
        .slice(0, 20)
        .map(
          (l) =>
            `- ${l.name || "—"} | الحالة: ${l.status || "new"} | واتساب: ${l.whatsapp || "—"} | انستقرام: ${l.instagram || "—"} | ${l.notes || ""}`,
        )
        .join("\n")
    : "لا يوجد عملاء بعد";
  const clinicsSummary = clinics.length
    ? clinics
        .slice(0, 20)
        .map(
          (c) =>
            `- ${c.name || "—"} (/c/${c.slug || ""}) | الحالة: ${c.status || "lead"} | الاشتراك: ${c.subscription_status || "none"} | الشهري: ${c.monthly_fee || 0}`,
        )
        .join("\n")
    : "لا توجد عيادات بعد";
  const upcoming = appts.filter((a) => ["pending", "confirmed", "rescheduled"].includes(a.status || "pending")).length;

  return runAgencyCopilot({
    svc,
    question,
    leadsSummary: `عدد العملاء المحتملين: ${leads.length}\nحالاتهم: ${
      Object.entries(counts)
        .map(([k, v]) => `${k}: ${v}`)
        .join(" | ") || "لا يوجد"
    }\nأحدث العملاء:\n${leadsSummary}\n\nالعيادات (Tenants):\n${clinicsSummary}`,
    appointmentsSummary: `إجمالي المواعيد: ${appts.length} | مواعيد قادمة نشطة: ${upcoming}`,
  });
}