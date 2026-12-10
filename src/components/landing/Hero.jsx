import { ArrowLeft, Check, Clock, Sparkles } from "lucide-react";
import { Image } from "@/components/ui/image";

const HERO_IMG =
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/701119ba5e9efe1452ff405e58667720_generated_image.png";

const stats = [
  { value: "7 أيام", label: "والتسليم جاهز" },
  { value: "24/7", label: "رد تلقائي" },
  { value: "+3 ساعات", label: "توفير يومي للاستقبال" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-primary/[0.08] via-background to-background">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-3xl" />

      <div className="wrap relative pb-16 pt-14 md:pb-24 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-1.5 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              مخصص لعيادات الأسنان والتجميل في الرياض
            </span>

            <h1 className="mt-7 font-heading text-[32px] font-extrabold leading-[1.25] tracking-tight text-foreground sm:text-5xl md:text-[54px] md:leading-[1.15]">
              عيادتك تستقبل الحجوزات
              <span className="text-primary"> 24 ساعة</span>
              <br className="hidden sm:block" /> بدون ما يرفع أحد السماعة
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-8 text-muted-foreground">
              نظام حجز واتساب تلقائي بالعربي السعودي: يرد على مريضك، يحجز له الموعد، يذكّره قبل الزيارة،
              ويتابعه بعدها. نركّبه لعيادتك وندرّب فريقك خلال 7 أيام.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#book" className="btn-primary w-full sm:w-auto">
                احجز عرض تجريبي مجاني
                <ArrowLeft className="h-4 w-4" />
              </a>
              <a href="#offer" className="btn-ghost w-full sm:w-auto">
                شوف العرض والسعر
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-primary" /> بدون عقود طويلة</span>
              <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-primary" /> يشتغل على رقمك الحالي</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> تسليم خلال 7 أيام</span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_30px_70px_-35px_rgba(74,29,122,0.55)]">
              <Image src={HERO_IMG} alt="عيادة أسنان حديثة في الرياض" className="h-[300px] w-full sm:h-[400px]" />
            </div>
            <div className="absolute -bottom-5 right-4 hidden rounded-2xl border border-border bg-white px-5 py-4 shadow-lg sm:block">
              <div className="font-heading text-lg font-extrabold text-primary">24/7</div>
              <div className="text-[11px] text-muted-foreground">رد تلقائي على واتساب</div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-3 sm:gap-5">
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