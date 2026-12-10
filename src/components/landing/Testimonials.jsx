import { Quote, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials({ items = [] }) {
  if (!items.length) return null;
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(160deg,#2A0F45_0%,#4A1D7A_50%,#3A1560_100%)] py-20 md:py-28">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#B98CF0]/20 blur-3xl animate-glow" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="wrap relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E3CDFB]">آراء العملاء</span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-[42px]">
            عيادات الرياض <span className="text-gradient">تتكلم عن النتيجة</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={i * 100}>
              <div className="glass card-lift h-full rounded-[24px] p-7 text-white">
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#E3CDFB] text-[#E3CDFB]" />
                  ))}
                </div>
                <Quote className="mt-5 h-6 w-6 text-white/30" />
                <p className="mt-3 text-[13.5px] leading-8 text-white/85">{t.quote}</p>
                <div className="mt-6 border-t border-white/15 pt-4">
                  <div className="font-heading text-[14px] font-bold">{t.name}</div>
                  <div className="mt-1 text-[11.5px] text-white/55">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}