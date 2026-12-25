import { Link } from "@tanstack/react-router";
import { ExternalLink, LayoutDashboard, Pencil } from "lucide-react";

const STATUS_LABEL = { lead: "Lead", trial: "تجريبي", active: "نشط", paused: "موقوف" };
const STATUS_STYLE = {
  lead: "bg-secondary text-muted-foreground ring-border",
  trial: "bg-amber-50 text-amber-700 ring-amber-200",
  active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  paused: "bg-red-50 text-red-700 ring-red-200",
};

export default function TenantsTable({ tenants = [], onEdit }) {
  if (!tenants.length) {
    return (
      <div className="card-lux p-12 text-center">
        <p className="font-heading text-base font-bold">ما فيه عيادات بعد</p>
        <p className="mt-2 text-[12.5px] text-muted-foreground">
          اضغط «إنشاء ديمو جديد» لإنشاء أول عيادة بروابطها الجاهزة.
        </p>
      </div>
    );
  }

  return (
    <div className="card-lux overflow-x-auto">
      <table className="w-full min-w-[860px] text-right text-[13px]">
        <thead>
          <tr className="border-b border-border bg-secondary/70 text-[11px] uppercase tracking-wide text-muted-foreground">
            <th className="px-5 py-4 font-semibold">العيادة</th>
            <th className="px-4 py-4 font-semibold">الروابط</th>
            <th className="px-4 py-4 font-semibold">الحالة</th>
            <th className="px-4 py-4 font-semibold">الاشتراك</th>
            <th className="px-5 py-4 font-semibold">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((t) => (
            <tr key={t.id} className="border-b border-border/60 last:border-0 hover:bg-secondary/40">
              <td className="px-5 py-4">
                <div className="font-bold">{t.name}</div>
                <div dir="ltr" className="text-[11.5px] text-muted-foreground">/{t.slug}</div>
              </td>
              <td className="px-4 py-4">
                <div className="flex flex-col gap-1.5 text-[12px]">
                  <Link
                    to="/c/$clinicSlug"
                    params={{ clinicSlug: t.slug }}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    صفحة العيادة
                  </Link>
                  <Link
                    to="/admin/$clinicSlug"
                    params={{ clinicSlug: t.slug }}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    لوحة العيادة
                  </Link>
                </div>
              </td>
              <td className="px-4 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold ring-1 ${
                    STATUS_STYLE[t.status] || STATUS_STYLE.lead
                  }`}
                >
                  {STATUS_LABEL[t.status] || t.status}
                </span>
              </td>
              <td className="px-4 py-4 text-[12px]">
                <div>{t.subscription_status || "none"}</div>
                <div className="text-[11px] text-muted-foreground">
                  ${t.monthly_fee || 0}/شهر · ${t.plan_price || 0} تأسيس
                </div>
              </td>
              <td className="px-5 py-4">
                <button
                  type="button"
                  onClick={() => onEdit?.(t)}
                  className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary transition hover:border-primary/40"
                  aria-label="إعدادات"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}