import { Instagram, MessageCircle, Pencil, Trash2 } from "lucide-react";
import StatusBadge, { LEAD_STATUSES, LEAD_STATUS_LABEL } from "@/components/crm/StatusBadge";
import { whatsappDigits } from "@/lib/demoClinics";

export default function LeadsTable({ leads = [], onStatus, onEdit, onDelete }) {
  if (!leads.length) {
    return (
      <div className="card-lux p-12 text-center">
        <p className="font-heading text-base font-bold">ما فيه عملاء محتملون بعد</p>
        <p className="mt-2 text-[12.5px] text-muted-foreground">
          أضف عميلاً محتملاً أو انتظر طلبات نموذج الموقع الرئيسي.
        </p>
      </div>
    );
  }

  return (
    <div className="card-lux overflow-x-auto">
      <table className="w-full min-w-[860px] text-right text-[13px]">
        <thead>
          <tr className="border-b border-border bg-secondary/70 text-[11px] uppercase tracking-wide text-muted-foreground">
            <th className="px-5 py-4 font-semibold">العيادة المستهدفة</th>
            <th className="px-4 py-4 font-semibold">التواصل</th>
            <th className="px-4 py-4 font-semibold">الخدمة</th>
            <th className="px-4 py-4 font-semibold">الحالة</th>
            <th className="px-4 py-4 font-semibold">ملاحظات</th>
            <th className="px-5 py-4 font-semibold">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-border/60 last:border-0 hover:bg-secondary/40">
              <td className="px-5 py-4">
                <div className="font-bold">{lead.name}</div>
                {lead.contact_name && <div className="text-[11.5px] text-muted-foreground">{lead.contact_name}</div>}
                {lead.demo_date && (
                  <div className="text-[11px] text-muted-foreground">تاريخ الديمو: {lead.demo_date}</div>
                )}
              </td>
              <td className="px-4 py-4">
                <div className="flex flex-col gap-1 text-[12px]">
                  {lead.whatsapp && (
                    <a
                      href={`https://wa.me/${whatsappDigits(lead.whatsapp)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {lead.whatsapp}
                    </a>
                  )}
                  {lead.instagram && (
                    <span dir="ltr" className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Instagram className="h-3.5 w-3.5" />
                      @{lead.instagram.replace(/^@/, "")}
                    </span>
                  )}
                </div>
              </td>
              <td className="px-4 py-4 text-[12px]">{lead.service || "—"}</td>
              <td className="px-4 py-4">
                <select
                  value={lead.status || "new"}
                  onChange={(e) => onStatus?.(lead.id, e.target.value)}
                  className="field w-36 bg-background py-1.5 text-[12px]"
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {LEAD_STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
                <div className="mt-1.5">
                  <StatusBadge status={lead.status} />
                </div>
              </td>
              <td className="max-w-[220px] px-4 py-4 text-[12px] text-muted-foreground">
                <span className="line-clamp-2">{lead.notes || "—"}</span>
              </td>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit?.(lead)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-border text-primary transition hover:border-primary/40"
                    aria-label="تعديل"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete?.(lead)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-border text-destructive transition hover:border-destructive/40"
                    aria-label="حذف"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}