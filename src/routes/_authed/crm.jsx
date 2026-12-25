import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CalendarCheck2, HandCoins, Plus, Sparkles, Users } from "lucide-react";
import Shell from "@/components/dashboard/Shell";
import LeadsTable from "@/components/crm/LeadsTable";
import LeadDialog from "@/components/crm/LeadDialog";
import TenantsTable from "@/components/crm/TenantsTable";
import TenantEditDialog from "@/components/crm/TenantEditDialog";
import CreateDemoDialog from "@/components/crm/CreateDemoDialog";
import AgencyAssistant from "@/components/crm/AgencyAssistant";
import {
  deleteAgencyLead,
  getBookingStats,
  listAgencyLeads,
  listClinics,
  saveAgencyLead,
  updateClinicTenant,
} from "@/lib/clinic-fns";

export const Route = createFileRoute("/_authed/crm")({
  head: () => ({
    meta: [{ title: "لوحة الوكالة — Zednova" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: CrmPage,
});

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="card-lux flex items-center gap-4 p-5">
      <span className="icon-orb h-11 w-11 shrink-0">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="text-[11.5px] font-semibold text-muted-foreground">{label}</div>
        <div className="font-heading text-2xl font-extrabold">{value}</div>
      </div>
    </div>
  );
}

function CrmPage() {
  const [leads, setLeads] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [leadDialog, setLeadDialog] = useState({ open: false, lead: null });
  const [demoOpen, setDemoOpen] = useState(false);
  const [editingTenant, setEditingTenant] = useState(null);

  const loadLeads = useServerFn(listAgencyLeads);
  const loadTenants = useServerFn(listClinics);
  const loadStats = useServerFn(getBookingStats);
  const saveLead = useServerFn(saveAgencyLead);
  const removeLead = useServerFn(deleteAgencyLead);
  const saveTenant = useServerFn(updateClinicTenant);

  async function refresh() {
    try {
      const [l, t, s] = await Promise.all([loadLeads(), loadTenants(), loadStats()]);
      setLeads(l || []);
      setTenants(t || []);
      setStats(s || null);
      setError("");
    } catch {
      setError("تعذر تحميل البيانات. تأكد أنك مسجّل بحساب مشرف.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function onLeadStatus(id, status) {
    setLeads((list) => list.map((l) => (l.id === id ? { ...l, status } : l)));
    try {
      await saveLead({ data: { id, patch: { status } } });
    } catch {
      setError("تعذر تحديث الحالة، جرّب مرة ثانية.");
    }
  }

  async function onLeadSave(patch, id) {
    await saveLead({ data: { id, patch } });
    await refresh();
  }

  async function onLeadDelete(lead) {
    if (typeof window !== "undefined" && !window.confirm(`حذف «${lead.name}»؟`)) return;
    try {
      await removeLead({ data: { id: lead.id } });
      setLeads((list) => list.filter((l) => l.id !== lead.id));
    } catch {
      setError("تعذر الحذف، جرّب مرة ثانية.");
    }
  }

  async function onTenantSave(id, patch) {
    await saveTenant({ data: { id, patch } });
    await refresh();
  }

  const paidLeads = leads.filter((l) => l.status === "paid").length;
  const activeTenants = tenants.filter((t) => t.status === "active").length;

  return (
    <Shell active="dashboard" actions={
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setLeadDialog({ open: true, lead: null })}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[12px] font-bold text-primary transition hover:border-primary/30"
        >
          <Plus className="h-3.5 w-3.5" />
          عميل محتمل
        </button>
        <button
          type="button"
          onClick={() => setDemoOpen(true)}
          className="btn-primary px-4 py-2 text-[12px]"
        >
          <Sparkles className="h-3.5 w-3.5" />
          إنشاء ديمو جديد
        </button>
      </div>
    }>
      <div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight md:text-[28px]">لوحة الوكالة</h1>
        <p className="mt-1.5 text-[12.5px] text-muted-foreground">
          مساحة الوكالة: العملاء المحتملون، العيادات (Tenants)، والمبيعات. منفصلة تماماً عن لوحات العيادات.
        </p>
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-2.5 text-[12.5px] text-destructive">{error}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Users} label="عملاء محتملون" value={leads.length} />
        <Stat icon={Sparkles} label="عيادات (Tenants)" value={`${tenants.length} (${activeTenants} نشط)`} />
        <Stat icon={CalendarCheck2} label="مواعيد قادمة هذا الأسبوع" value={stats?.week ?? 0} />
        <Stat icon={HandCoins} label="عملاء مدفوعون" value={paidLeads} />
      </div>

      <section id="clinics" className="mt-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-extrabold">العيادات (Tenants)</h2>
          <span className="text-[11.5px] text-muted-foreground">{tenants.length} عيادة</span>
        </div>
        <div className="mt-4">
          {loading ? (
            <div className="card-lux p-10 text-center text-[12.5px] text-muted-foreground">جاري التحميل…</div>
          ) : (
            <TenantsTable tenants={tenants} onEdit={setEditingTenant} />
          )}
        </div>
      </section>

      <section id="bookings" className="mt-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-extrabold">العملاء المحتملون</h2>
          <span className="text-[11.5px] text-muted-foreground">{leads.length} عميل</span>
        </div>
        <div className="mt-4">
          <LeadsTable
            leads={leads}
            onStatus={onLeadStatus}
            onEdit={(lead) => setLeadDialog({ open: true, lead })}
            onDelete={onLeadDelete}
          />
        </div>
      </section>

      <section className="mt-9">
        <AgencyAssistant />
      </section>

      <LeadDialog
        open={leadDialog.open}
        lead={leadDialog.lead}
        onOpenChange={(open) => setLeadDialog({ open, lead: open ? leadDialog.lead : null })}
        onSave={onLeadSave}
      />
      <CreateDemoDialog open={demoOpen} onOpenChange={setDemoOpen} onCreated={refresh} />
      <TenantEditDialog
        open={Boolean(editingTenant)}
        tenant={editingTenant}
        onOpenChange={(open) => !open && setEditingTenant(null)}
        onSave={onTenantSave}
      />
    </Shell>
  );
}