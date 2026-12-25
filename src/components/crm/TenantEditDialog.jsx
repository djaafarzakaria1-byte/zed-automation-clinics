import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const TENANT_STATUSES = [
  { v: "lead", l: "Lead" },
  { v: "trial", l: "تجريبي" },
  { v: "active", l: "نشط" },
  { v: "paused", l: "موقوف" },
];

const SUB_STATUSES = [
  { v: "none", l: "بدون" },
  { v: "trial", l: "تجربة" },
  { v: "active", l: "نشط" },
  { v: "past_due", l: "متأخر" },
  { v: "cancelled", l: "ملغي" },
];

export default function TenantEditDialog({ open, onOpenChange, tenant, onSave }) {
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open || !tenant) return;
    setForm({
      name: tenant.name || "",
      name_en: tenant.name_en || "",
      phone: tenant.phone || "",
      whatsapp_number: tenant.whatsapp_number || "",
      status: tenant.status || "lead",
      subscription_status: tenant.subscription_status || "none",
      plan_price: tenant.plan_price || 0,
      monthly_fee: tenant.monthly_fee || 0,
      setup_paid_1: Boolean(tenant.setup_paid_1),
      setup_paid_2: Boolean(tenant.setup_paid_2),
      first_month_free: Boolean(tenant.first_month_free),
      notes: tenant.notes || "",
      admin_pin: "",
    });
    setError("");
  }, [open, tenant]);

  if (!form) return null;
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setBool = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.checked }));

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const patch = {
        name: form.name,
        name_en: form.name_en,
        phone: form.phone,
        whatsapp_number: form.whatsapp_number,
        status: form.status,
        subscription_status: form.subscription_status,
        plan_price: Number(form.plan_price) || 0,
        monthly_fee: Number(form.monthly_fee) || 0,
        setup_paid_1: form.setup_paid_1,
        setup_paid_2: form.setup_paid_2,
        first_month_free: form.first_month_free,
        notes: form.notes,
      };
      if (form.admin_pin.trim().length >= 4) patch.admin_pin = form.admin_pin.trim();
      await onSave(tenant.id, patch);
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
          <DialogTitle className="font-heading">إعدادات العيادة</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الاسم (عربي)</label>
              <input value={form.name} onChange={set("name")} className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الاسم (إنجليزي)</label>
              <input value={form.name_en} onChange={set("name_en")} dir="ltr" className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الجوال</label>
              <input value={form.phone} onChange={set("phone")} dir="ltr" className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">رقم واتساب البوت</label>
              <input value={form.whatsapp_number} onChange={set("whatsapp_number")} dir="ltr" className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">حالة العيادة</label>
              <select value={form.status} onChange={set("status")} className="field bg-background">
                {TENANT_STATUSES.map((s) => (
                  <option key={s.v} value={s.v}>
                    {s.l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">حالة الاشتراك</label>
              <select value={form.subscription_status} onChange={set("subscription_status")} className="field bg-background">
                {SUB_STATUSES.map((s) => (
                  <option key={s.v} value={s.v}>
                    {s.l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">قيمة التأسيس ($)</label>
              <input value={form.plan_price} onChange={set("plan_price")} type="number" dir="ltr" className="field" />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الاشتراك الشهري ($)</label>
              <input value={form.monthly_fee} onChange={set("monthly_fee")} type="number" dir="ltr" className="field" />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1 text-[12px]">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={form.setup_paid_1} onChange={setBool("setup_paid_1")} />
              الدفعة الأولى مدفوعة
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={form.setup_paid_2} onChange={setBool("setup_paid_2")} />
              الدفعة الثانية مدفوعة
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" checked={form.first_month_free} onChange={setBool("first_month_free")} />
              أول شهر مجاني
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">
              كلمة مرور لوحة العيادة (اتركها فارغة لعدم التغيير)
            </label>
            <input value={form.admin_pin} onChange={set("admin_pin")} dir="ltr" className="field" placeholder="4 أحرف على الأقل" />
          </div>
          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">ملاحظات داخلية</label>
            <textarea value={form.notes} onChange={set("notes")} rows={2} className="field" />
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