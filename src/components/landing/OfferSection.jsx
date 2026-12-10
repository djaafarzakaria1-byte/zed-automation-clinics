import { Check, Globe, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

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

export default function OfferSection({ prices, onPickWebsite }) {
  return (
    <section id="offer" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-10 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-3xl" />

      <div className="wrap relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">العرض</span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-[42px]">
            {prices.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-muted-foreground">{prices.sub}</p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl items-stretch gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card-lux card-lift flex h-full flex-col p-8">
              <span className="text-xs font-semibold text-muted-foreground">السعر العادي</span>
              <div className="mt-3 flex items-end gap-2">
                <span className="font-heading text-4xl font-extrabold tracking-tight">{prices.standard}</span>
                <span className="pb-1.5 text-xs text-muted-foreground">دفعة واحدة</span>
              </div>
              <p className="mt-4 text-[13.5px] leading-7 text-muted-foreground">{prices.standardNote}</p>
              <ul className="mt-6 space-y-3 text-[13.5px]">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[linear-gradient(150deg,#4A1D7A_0%,#5B2C8A_45%,#2A0F45_100%)] p-8 text-white shadow-[0_50px_90px_-45px_rgba(74,29,122,0.95)] transition duration-500 hover:-translate-y-1.5">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl animate-glow" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#B98CF0]/25 blur-3xl" />
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold backdrop-blur">
                <Sparkles className="h-3 w-3" />
                أول عيادتين فقط
              </span>
              <div className="mt-4 flex items-end gap-2">
                <span className="font-heading text-5xl font-extrabold tracking-tight">{prices.launch}</span>
                <span className="pb-2 text-sm text-white/55 line-through">{prices.launchOld}</span>
              </div>
              <p className="mt-3 text-[13.5px] leading-7 text-white/75">{prices.launchNote}</p>
              <ul className="mt-6 space-y-3 text-[13.5px]">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-primary shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-white/95"
              >
                احجز مكان عيادتك
              </a>
              <p className="mt-3 text-center text-[11px] text-white/60">{prices.delivery}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="mx-auto mt-6 max-w-4xl">
          <div className="card-lux card-lift flex flex-col gap-6 p-8 md:flex-row md:items-center">
            <span className="icon-orb h-14 w-14 shrink-0">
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
              <button type="button" onClick={() => onPickWebsite?.()} className="btn-ghost w-full">أبغى الإضافة</button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">السعر يُحدد في العرض التجريبي</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}