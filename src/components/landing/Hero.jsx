import { useEffect, useState } from "react";
import { ArrowLeft, Check, Clock, Sparkles } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function Hero({ content }) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const shift = Math.min(offset, 800) * 0.28;
  const stats = content.stats || [];

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="h-[118%] w-full will-change-transform"
          style={{ transform: `translate3d(0, ${shift}px, 0) scale(1.06)` }}
        >
          <Image src={content.banner} alt="عيادة أسنان حديثة في الرياض" className="h-full w-full" fittingType="fill" />
        </div>
        <div className="absolute inset-0 bg-[#3A1560]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A0F45]/85 via-[#2A0F45]/25 to-[#2A0F45]/60" />
        <div className="absolute -top-32 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#B98CF0]/25 blur-[120px] animate-glow" />
      </div>

      <div className="wrap relative flex min-h-[620px] flex-col items-center justify-center py-20 text-center md:min-h-[720px] md:py-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11.5px] font-semibold text-white/90 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#E3CDFB]" />
          {content.badge}
        </span>

        <h1 className="mt-8 max-w-4xl font-heading text-[34px] font-extrabold leading-[1.22] tracking-tight text-white sm:text-5xl md:text-[64px] md:leading-[1.1]">
          {content.title1}
          <span className="text-gradient">{content.accent}</span>
          <br className="hidden sm:block" /> {content.title2}
        </h1>

        <p className="mt-7 max-w-2xl text-[14.5px] leading-8 text-white/75 sm:text-base">{content.subtitle}</p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="#book" className="btn-glow w-full animate-floaty-slow sm:w-auto">
            {content.ctaPrimary}
            <ArrowLeft className="h-4 w-4" />
          </a>
          <a href="#offer" className="btn-glass w-full sm:w-auto">
            {content.ctaSecondary}
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12.5px] text-white/70">
          <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-[#E3CDFB]" /> بدون عقود طويلة</span>
          <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-[#E3CDFB]" /> يشتغل على رقمك الحالي</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#E3CDFB]" /> تسليم خلال 7 أيام</span>
        </div>

        <div className="mt-14 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`glass rounded-[24px] px-5 py-5 text-center shadow-[0_30px_60px_-40px_rgba(0,0,0,0.8)] ${i === 1 ? "animate-floaty" : i === 2 ? "animate-floaty-slow" : ""}`}
            >
              <div className="font-heading text-2xl font-extrabold text-white">{s.value}</div>
              <div className="mt-1 text-[11.5px] leading-5 text-white/65">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}