import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Copy, ExternalLink, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { createClinicDemo } from "@/lib/clinic-fns";

const EMPTY = {
  name: "",
  name_en: "",
  logo: "",
  phone: "",
  whatsapp_number: "",
  address: "",
  hours: "",
  services: "",
  doctors: "",
  pin: "",
};

const lines = (text) =>
  String(text || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
const csv = (text) =>
  String(text || "")
    .split(/[,،]/)
    .map((s) => s.trim())
    .filter(Boolean);

// One-click discovery form: creates Clinic + seeded SiteContent + Services + Doctors,
// and instantly gives /c/{slug} and /admin/{slug}.
export default function CreateDemoDialog({ open, onOpenChange, onCreated }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState("");
  const createDemo = useServerFn(createClinicDemo);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function reset() {
    setForm(EMPTY);
    setResult(null);
    setError("");
    setCopied("");
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("اسم العيادة مطلوب.");
      return;
    }
    if (form.pin.trim().length < 4) {
      setError("كلمة مرور لوحة العيادة 4 أحرف على الأقل.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await createDemo({
        data: {
          name: form.name.trim(),
          name_en: form.name_en.trim() || undefined,
          logo: form.logo.trim() || undefined,
          phone: form.phone.trim() || undefined,
          whatsapp_number: form.whatsapp_number.trim() || form.phone.trim() || undefined,
          address: form.address.trim() || undefined,
          hours: lines(form.hours),
          services: csv(form.services),
          doctors: csv(form.doctors),
          pin: form.pin.trim(),
        },
      });
      setResult(res);
      onCreated?.();
    } catch {
      setError("تعذر إنشاء الديمو، جرّب مرة ثانية.");
    } finally {
      setSaving(false);
    }
  }

  async function copy(text, key) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  const origin = typeof window === "undefined" ? "" : window.location.origin;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) reset();
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-heading">
            <Sparkles className="h-4 w-4 text-primary" />
            إنشاء ديمو جديد
          </DialogTitle>
        </DialogHeader>

        {result ? (
          <div className="space-y-4">
            <p className="rounded-xl bg-emerald-50 px-4 py-3 text-[12.5px] font-semibold text-emerald-700">
              تم إنشاء العيادة. روابطها جاهزة فوراً:
            </p>
            {[
              { label: "صفحة العيادة", value: `${origin}${result.siteUrl}`, key: "site" },
              { label: "لوحة العيادة", value: `${origin}${result.adminUrl}`, key: "admin" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-2 rounded-xl border border-border px-3 py-2.5">
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-muted-foreground">{item.label}</div>
                  <div dir="ltr" className="truncate text-[12px] font-bold text-primary">
                    {item.value}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copy(item.value, item.key)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-primary"
                  aria-label="نسخ"
                >
                  {copied === item.key ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
            ))}
            <div className="rounded-xl border border-border px-3 py-2.5 text-[12.5px]">
              كلمة مرور لوحة العيادة: <span dir="ltr" className="font-bold">{result.pin}</span>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={reset}>
                إنشاء عيادة أخرى
              </Button>
              <Button asChild>
                <a href={result.siteUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-1.5 h-4 w-4" />
                  افتح الصفحة
                </a>
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">اسم العيادة (عربي)</label>
                <input value={form.name} onChange={set("name")} className="field" placeholder="عيادات..." />
              </div>
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الاسم بالإنجليزي</label>
                <input value={form.name_en} onChange={set("name_en")} dir="ltr" className="field" placeholder="Clinic name" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">رابط الشعار (اختياري)</label>
                <input value={form.logo} onChange={set("logo")} dir="ltr" className="field" placeholder="https://..." />
              </div>
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">رقم الجوال</label>
                <input value={form.phone} onChange={set("phone")} dir="ltr" className="field" placeholder="+9665..." />
              </div>
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">رقم واتساب البوت</label>
                <input value={form.whatsapp_number} onChange={set("whatsapp_number")} dir="ltr" className="field" placeholder="+9665..." />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">العنوان</label>
                <input value={form.address} onChange={set("address")} className="field" placeholder="الحي، المدينة" />
              </div>
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الخدمات (افصل بفاصلة)</label>
                <input value={form.services} onChange={set("services")} className="field" placeholder="جلدية، ليزر، أسنان" />
              </div>
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">الأطباء (افصل بفاصلة)</label>
                <input value={form.doctors} onChange={set("doctors")} className="field" placeholder="د. ...، د. ..." />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">
                  ساعات العمل (سطر لكل فترة)
                </label>
                <textarea value={form.hours} onChange={set("hours")} rows={2} className="field" placeholder="السبت إلى الخميس: 1:00 ظهراً – 9:00 مساءً" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11.5px] font-semibold text-muted-foreground">
                  كلمة مرور لوحة العيادة (4 أحرف على الأقل)
                </label>
                <input value={form.pin} onChange={set("pin")} dir="ltr" className="field" placeholder="مثال: 4821" />
              </div>
            </div>
            {error && <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-[12px] text-destructive">{error}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
                إلغاء
              </Button>
              <Button type="submit" disabled={saving}>
                {saving && <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />}
                إنشاء الديمو
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}