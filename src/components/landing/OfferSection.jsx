import { Check, Globe, Sparkles } from "lucide-react";

const included = [
  "رد تلقائي 24/7 بالعربي السعودي",
  "حجز تلقائي وربط بالتقويم",
  "تذكيرات المواعيد والمتابعة",
  "لوحة CRM لكل عميل",
  "تدريب كامل لفريق العيادة",
  "دعم فني بعد التسليم",
];

const siteItems = [
  "موقع تعريفي بالعربي يفتح بسرعة على الجوال",
  "صفحة الخدمات والأسعار وفريق العيادة",
  "زر حجز مباشر متصل بنظام الواتساب",
  "يظهر في نتائج بحث جوجل باسم عيادتك",
];

export default function OfferSection() {
  return (
    <section id="offer" className="bg-background py-20 md:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">العرض</span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-[40px]">
            عرض الإطلاق لأول عيادتين في الرياض
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-muted-foreground">
            سعر الإطلاق 1,500 دولار بدل 1,800 دولار، مقابل رأي مصوّر بالفيديو بعد التشغيل.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          <div className="card-soft flex flex-col p-8">
            <span className="text-xs font-semibold text-muted-foreground">السعر العادي</span>
            <div className="mt-3 flex items-end gap-2">
              <span className="font-heading text-4xl font-extrabold tracking-tight">$1,800</span>
              <span className="pb-1.5 text-xs text-muted-foreground">دفعة واحدة</span>
            </div>
            <p className="mt-4 text-[13.5px] leading-7 text-muted-foreground">
              نفس النظام الكامل، مناسب للعيادات اللي تحجز بعد اكتمال عيادتين الإطلاق.
            </p>
            <ul className="mt-6 space-y-3 text-[13.5px]">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-2xl bg-primary p-8 text-white shadow-[0_40px_80px_-40px_rgba(74,29,122,0.85)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Sparkles className="h-3 w-3" />
              أول عيادتين فقط
            </span>
            <div className="mt-4 flex items-end gap-2">
              <span className="font-heading text-5xl font-extrabold tracking-tight">$1,500</span>
              <span className="pb-2 text-sm text-white/60 line-through">$1,800</span>
            </div>
            <p className="mt-3 text-[13.5px] leading-7 text-white/75">
              الدفع 900 دولار قبل البدء و900 دولار بعد التسليم، مقابل رأي مصوّر بالفيديو.
            </p>
            <ul className="mt-6 space-y-3 text-[13.5px]">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-primary transition hover:bg-white/90"
            >
              احجز مكان عيادتك
            </a>
            <p className="mt-3 text-center text-[11px] text-white/60">التسليم خلال 7 أيام من الاتفاق</p>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-4xl">
          <div className="card-soft flex flex-col gap-6 p-8 md:flex-row md:items-center">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/[0.08] text-primary">
              <Globe className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-xl font-extrabold">موقع عيادة احترافي</h3>
                <span className="rounded-full bg-secondary px-2.5 py-1 text-[10.5px] font-bold text-primary">إضافة اختيارية</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-7 text-muted-foreground">
                إضافة على نظام الواتساب: موقع بسيط واحترافي لعيادتك، والحجز فيه يدخل على نفس النظام.
              </p>
              <ul className="mt-4 grid gap-2 text-[13px] sm:grid-cols-2">
                {siteItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-40">
              <a href="#book" className="btn-ghost w-full">أبغى الإضافة</a>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">السعر يُحدد في العرض التجريبي</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}