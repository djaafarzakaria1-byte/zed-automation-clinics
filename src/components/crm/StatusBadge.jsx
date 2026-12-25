export const LEAD_STATUSES = ["new", "contacted", "demo_sent", "meeting", "paid"];

export const LEAD_STATUS_LABEL = {
  new: "جديد",
  contacted: "تم التواصل",
  demo_sent: "أُرسل الديمو",
  meeting: "اجتماع",
  paid: "مدفوع",
};

export const LEAD_STATUS_STYLE = {
  new: "bg-secondary text-muted-foreground ring-border",
  contacted: "bg-blue-50 text-blue-700 ring-blue-200",
  demo_sent: "bg-amber-50 text-amber-700 ring-amber-200",
  meeting: "bg-purple-50 text-purple-700 ring-purple-200",
  paid: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

// Legacy aliases used by older components.
export const STATUSES = LEAD_STATUSES;
export const STATUS_LABEL = LEAD_STATUS_LABEL;

export default function StatusBadge({ status = "new" }) {
  const key = LEAD_STATUS_LABEL[status] ? status : "new";
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold ring-1 ${LEAD_STATUS_STYLE[key]}`}
    >
      {LEAD_STATUS_LABEL[key]}
    </span>
  );
}