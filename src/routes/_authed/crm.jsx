import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import LeadsTable from "@/components/crm/LeadsTable";
import { STATUSES, STATUS_LABEL } from "@/components/crm/StatusBadge";

export const Route = createFileRoute("/_authed/crm")({
  head: () => ({ meta: [{ title: "CRM — عملاء Zed Automation" }] }),
  component: CrmPage,
});

function CrmPage() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Clinic.list({ sort: "-created_date", limit: 200 })
      .then((page) => setClinics(page.items || []))
      .finally(() => setLoading(false));
  }, []);

  async function changeStatus(id, status) {
    setClinics((list) => list.map((c) => (c.id === id ? { ...c, status } : c)));
    await base44.entities.Clinic.update(id, { status });
  }

  const counts = STATUSES.map((s) => ({
    status: s,
    count: clinics.filter((c) => (c.status || "New") === s).length,
  }));

  return (
    <div className="min-h-screen bg-secondary/40">
      <header className="border-b border-border bg-white">
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 text-[13px] font-semibold text-muted-foreground hover:text-primary">
            <ArrowRight className="h-4 w-4" />
            الصفحة الرئيسية
          </Link>
          <span className="font-heading text-[15px] font-bold">Zed Automation — CRM</span>
        </div>
      </header>

      <main className="wrap py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight md:text-3xl">عملاء عيادات الرياض</h1>
            <p className="mt-2 text-[13px] text-muted-foreground">
              كل عيادة في مرحلة واحدة من المسار. غيّر الحالة من الجدول مباشرة.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-white px-5 py-3 text-center">
            <div className="font-heading text-xl font-extrabold text-primary">{clinics.length}</div>
            <div className="text-[11px] text-muted-foreground">إجمالي العملاء</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {counts.map(({ status, count }) => (
            <span key={status} className="rounded-full border border-border bg-white px-3.5 py-1.5 text-[11.5px] font-semibold text-muted-foreground">
              {STATUS_LABEL[status]} · <b className="text-foreground">{count}</b>
            </span>
          ))}
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="card-soft flex items-center justify-center gap-3 p-16 text-[13px] text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              جاري تحميل العملاء…
            </div>
          ) : (
            <LeadsTable clinics={clinics} onStatusChange={changeStatus} />
          )}
        </div>
      </main>
    </div>
  );
}