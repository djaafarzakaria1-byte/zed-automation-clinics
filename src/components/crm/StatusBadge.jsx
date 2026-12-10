const styles = {
  New: "bg-slate-100 text-slate-700",
  Contacted: "bg-blue-50 text-blue-700",
  Replied: "bg-amber-50 text-amber-700",
  Meeting: "bg-purple-50 text-primary",
  Paid: "bg-emerald-50 text-emerald-700",
};

export const STATUSES = ["New", "Contacted", "Replied", "Meeting", "Paid"];

export const STATUS_LABEL = {
  New: "جديد",
  Contacted: "تم التواصل",
  Replied: "رد",
  Meeting: "اجتماع",
  Paid: "مدفوع",
};

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-[11.5px] font-bold ${styles[status] || styles.New}`}>
      {STATUS_LABEL[status] || status}
    </span>
  );
}