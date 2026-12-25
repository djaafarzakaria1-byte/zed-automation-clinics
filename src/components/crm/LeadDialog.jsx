import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LEAD_STATUSES, LEAD_STATUS_LABEL } from "@/components/crm/StatusBadge";

const EMPTY = {
  name: "",
  contact_name: "",
  whatsapp: "",
  instagram: "",
  status: "new",
  service: "",
  demo_date: "",
  notes: "",
};

export default function LeadDialog({ open, onOpenChange, lead, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setForm(lead ? { ...EMPTY, ...lead } : EMPTY);
    setError("");
  }, [open, lead]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("اسم العيادة مطلوب.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave(
        {
          name: form.name.trim(),
          contact_name: form.contact_name,
          whatsapp: form.whatsapp,
          instagram: form.instagram,
          status: form.status,
          service: form.service,
          demo_date: form.demo_date,
          notes: form.notes,
        },
        lead?.id,
      );
      onOpenChange(false);
    } catch {
      setError("تعذر الحفظ، جرّب مرة ثانية.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg" dir="rtl">
        <DialogHeader>
          <DialogTitle className="font-heading">{lead ? "تعديل عميل محتمل" : "إضافة عميل محتمل"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">اسم العيادة</label>
              <input value={form.name} onChange={set("name")} className="field" placeholder="عيادات..." />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">اسم المسؤول</label>
              <input value={form.contact_name} onChange={set("contact_name")} className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">رقم الواتساب</label>
              <input value={form.whatsapp} onChange={set("whatsapp")} dir="ltr" className="field" placeholder="+9665..." />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">انستقرام</label>
              <input value={form.instagram} onChange={set("instagram")} dir="ltr" className="field" placeholder="clinic" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الحالة</label>
              <select value={form.status} onChange={set("status")} className="field bg-background">
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {LEAD_STATUS_LABEL[s]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الخدمة المطلوبة</label>
              <input value={form.service} onChange={set("service")} className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">تاريخ الديمو</label>
              <input value={form.demo_date} onChange={set("demo_date")} type="date" className="field" />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">ملاحظات</label>
            <textarea value={form.notes} onChange={set("notes")} rows={3} className="field" />
          </div>
          {error && <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-[12px] text-destructive">{error}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              إلغاء
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />}
              حفظ
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}