import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Loader2, Search } from "lucide-react";
import { base44 } from "@/api/base44Client";
import LeadsTable from "@/components/crm/LeadsTable";
import AddClinicDialog from "@/components/crm/AddClinicDialog";
import { STATUSES, STATUS_LABEL } from "@/components/crm/StatusBadge";

export const Route = createFileRoute("/_authed/crm")({
  head: () => ({ meta: [{ title: "CRM — عملاء Zed Automation" }] }),
  component: CrmPage,
});

function CrmPage() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    base44.entities.Clinic.list({ sort: "-created_date", limit: 200 })
      .then((page) => setClinics(page.items || []))
      .finally(() => setLoading(false));
  }, []);

  async function changeStatus(id, status) {
    setClinics((list) => list.map((c) => (c.id === id ? { ...c, status } : c)));
    await base44.entities.Clinic.update(id, { status });
  }

  const q = query.trim().toLowerCase();
  const filtered = q
    ? clinics.filter((c) =>
        [c.name, c.whatsapp, c.instagram, c.notes].filter(Boolean).some((v) => v.toLowerCase().includes(q))
      )
    : clinics;

  const counts = STATUSES.map((s) => ({
    status: s,
    count: clinics.filter((c) => (c.status || "New") === s).length,
  }));

  return (
    <div className="min-h-screen bg-background">
      <header className="site-header">
        <div className="wrap flex h-[72px] items-center justify-between">
          <span className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-sm font-bold text-primary">Z</span>
            <span className="font-heading text-[15px] font-bold text-white">Zed Automation — CRM</span>
          </span>
          <Link to="/" className="flex items-center gap-2 text-[13px] font-semibold text-white/80 hover:text-white">
            <ArrowRight className="h-4 w-4" />
            الصفحة الرئيسية
          </Link>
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
          <div className="rounded-2xl border border-border bg-card px-5 py-3 text-center shadow-sm">
            <div className="font-heading text-xl font-extrabold text-primary">{clinics.length}</div>
            <div className="text-[11px] text-muted-foreground">إجمالي العملاء</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {counts.map(({ status, count }) => (
            <span key={status} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[11.5px] font-semibold text-muted-foreground">
              {STATUS_LABEL[status]} · <b className="text-foreground">{count}</b>
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث باسم العيادة أو الرقم…"
              className="field bg-card pr-10"
            />
          </div>
          <AddClinicDialog onCreated={(c) => setClinics((list) => [c, ...list])} />
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="card-soft flex items-center justify-center gap-3 p-16 text-[13px] text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              جاري تحميل العملاء…
            </div>
          ) : (
            <LeadsTable clinics={filtered} onStatusChange={changeStatus} />
          )}
        </div>
      </main>
    </div>
  );
}