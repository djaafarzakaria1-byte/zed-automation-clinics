import { useEffect, useState } from "react";
import { Loader2, Save, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { STATUSES, STATUS_LABEL } from "@/components/crm/StatusBadge";

export default function ClinicEditDialog({ clinic, open, onOpenChange, onSave, onDelete }) {
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!clinic) return;
    setForm({
      name: clinic.name || "",
      whatsapp: clinic.whatsapp || "",
      instagram: clinic.instagram || "",
      status: clinic.status || "New",
      service: clinic.service || "",
      booking_date: clinic.booking_date || "",
      notes: clinic.notes || "",
    });
    setError("");
  }, [clinic]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function save(e) {
    e.preventDefault();
    if (!form || busy) return;
    setBusy("save");
    setError("");
    try {
      await onSave(form);
    } catch {
      setError("تعذر الحفظ، جرّب مرة ثانية.");
    } finally {
      setBusy("");
    }
  }

  async function remove() {
    if (!clinic || busy) return;
    if (!window.confirm(`حذف «${clinic.name}» نهائياً؟`)) return;
    setBusy("delete");
    setError("");
    try {
      await onDelete(clinic.id);
    } catch {
      setError("تعذر الحذف، جرّب مرة ثانية.");
    } finally {
      setBusy("");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg font-extrabold">تعديل بيانات العميل</DialogTitle>
        </DialogHeader>
        {form && (
          <form onSubmit={save} className="space-y-4">
            <div>
              <label className="mb-2 block text-[12.5px] font-semibold">اسم العيادة</label>
              <input required value={form.name} onChange={set("name")} className="field" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[12.5px] font-semibold">رقم الواتساب</label>
                <input value={form.whatsapp} onChange={set("whatsapp")} className="field" dir="ltr" />
              </div>
              <div>
                <label className="mb-2 block text-[12.5px] font-semibold">انستقرام</label>
                <input value={form.instagram} onChange={set("instagram")} className="field" dir="ltr" />
              </div>
              <div>
                <label className="mb-2 block text-[12.5px] font-semibold">الحالة</label>
                <select value={form.status} onChange={set("status")} className="field">
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-[12.5px] font-semibold">الخدمة المطلوبة</label>
                <input value={form.service} onChange={set("service")} className="field" />
              </div>
              <div>
                <label className="mb-2 block text-[12.5px] font-semibold">التاريخ المفضل</label>
                <input value={form.booking_date} onChange={set("booking_date")} className="field" dir="ltr" />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-[12.5px] font-semibold">ملاحظات</label>
              <textarea value={form.notes} onChange={set("notes")} rows={3} className="field" />
            </div>
            {error && <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-[12.5px] text-destructive">{error}</p>}
            <div className="flex items-center gap-2">
              <button type="submit" disabled={!!busy} className="btn-primary flex-1 disabled:opacity-70">
                {busy === "save" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                حفظ التعديلات
              </button>
              <button
                type="button"
                onClick={remove}
                disabled={!!busy}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-destructive/30 px-5 py-3 text-[12.5px] font-bold text-destructive transition hover:bg-destructive/10 disabled:opacity-60"
              >
                {busy === "delete" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                حذف
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}