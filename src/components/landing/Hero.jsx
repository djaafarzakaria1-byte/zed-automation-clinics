import { ArrowLeft, Check, Clock, Sparkles } from "lucide-react";

const stats = [
  { value: "7 أيام", label: "والتسليم جاهز" },
  { value: "24/7", label: "رد تلقائي" },
  { value: "+3 ساعات", label: "توفير يومي للاستقبال" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-primary/[0.05] blur-2xl" />

      <div className="wrap relative pb-24 pt-16 md:pb-32 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.06] px-4 py-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            مخصص لعيادات الأسنان والتجميل في الرياض
          </span>

          <h1 className="mt-7 font-heading text-[34px] font-extrabold leading-[1.25] tracking-tight text-foreground sm:text-5xl md:text-[62px] md:leading-[1.15]">
            عيادتك تستقبل الحجوزات
            <span className="text-primary"> 24 ساعة</span>
            <br className="hidden sm:block" /> بدون ما يرفع أحد السماعة
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-8 text-muted-foreground sm:text-base">
            نظام حجز واتساب تلقائي بالعربي السعودي: يرد على مريضك، يحجز له الموعد، يذكّره قبل الزيارة،
            ويتابعه بعدها. نركّبه لعيادتك وندرّب فريقك خلال 7 أيام.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#book" className="btn-primary w-full sm:w-auto">
              احجز عرض تجريبي مجاني
              <ArrowLeft className="h-4 w-4" />
            </a>
            <a href="#offer" className="btn-ghost w-full sm:w-auto">
              شوف العرض والسعر
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-primary" /> بدون عقود طويلة</span>
            <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-primary" /> يشتغل على رقمك الحالي</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> تسليم خلال 7 أيام</span>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
          {stats.map((s) => (
            <div key={s.label} className="card-soft px-4 py-6 text-center">
              <div className="font-heading text-xl font-extrabold text-primary sm:text-2xl">{s.value}</div>
              <div className="mt-1 text-[11px] leading-4 text-muted-foreground sm:text-xs">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}