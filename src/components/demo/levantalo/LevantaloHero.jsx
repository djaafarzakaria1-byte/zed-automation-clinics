import { MapPin, MessageCircle, Star } from "lucide-react";
import { Image } from "@/components/ui/image";
import { GOLD } from "@/lib/levantaloData";
import { whatsappDigits } from "@/lib/demoClinics";

const PARTICLES = [
  { left: "8%", top: "22%", size: 5, delay: "0s" },
  { left: "18%", top: "64%", size: 3, delay: "1.4s" },
  { left: "28%", top: "34%", size: 4, delay: "2.6s" },
  { left: "41%", top: "12%", size: 3, delay: "0.8s" },
  { left: "52%", top: "72%", size: 5, delay: "3.4s" },
  { left: "63%", top: "28%", size: 3, delay: "2.1s" },
  { left: "74%", top: "58%", size: 4, delay: "1.1s" },
  { left: "86%", top: "18%", size: 5, delay: "2.9s" },
  { left: "92%", top: "70%", size: 3, delay: "0.4s" },
];

export default function LevantaloHero({ clinic, content }) {
  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بحجز موعد.",
  )}`;

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${GOLD.mochaDeep} 0%, ${GOLD.mocha} 48%, ${GOLD.mochaMid} 100%)`,
      }}
    >
      <div className="absolute inset-0 opacity-25">
        <Image src={content.banner} alt="" className="h-full w-full object-cover" />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 80% 0%, rgba(184,137,43,0.22) 0%, rgba(42,24,15,0) 60%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="zed-particle absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: GOLD.goldLight,
              animationDelay: p.delay,
              boxShadow: `0 0 10px ${GOLD.goldLight}`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="text-center md:text-start">
          <div
            className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.36em] md:justify-start"
            style={{ color: GOLD.goldLight }}
          >
            <span className="h-px w-10" style={{ backgroundColor: GOLD.gold }} />
            LEVANTALO
          </div>

          <h1
            className="mt-6 font-heading text-[52px] font-extrabold leading-[1.05] tracking-tight sm:text-[72px] lg:text-[84px]"
            style={{
              backgroundImage: `linear-gradient(120deg, ${GOLD.goldLight} 0%, ${GOLD.gold} 55%, #F4E3BE 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {content.title}
          </h1>

          <p className="mt-5 text-[16px] font-semibold sm:text-[18px]" style={{ color: `${GOLD.onDark}cc` }}>
            {content.subtitle}
          </p>

          <span
            className="mt-7 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-semibold"
            style={{ borderColor: `${GOLD.goldLight}66`, backgroundColor: "rgba(255,255,255,0.08)", color: GOLD.onDark }}
          >
            <span className="inline-flex items-center gap-0.5" style={{ color: GOLD.goldLight }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4" fill="currentColor" />
              ))}
            </span>
            {clinic.rating} من 5
            <span className="font-normal opacity-70">({clinic.reviews} تقييم)</span>
          </span>

          <div className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row md:justify-start">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="zed-pulse inline-flex w-full items-center justify-center gap-2.5 rounded-full px-9 text-[16px] font-extrabold text-white transition hover:opacity-95 sm:w-auto"
              style={{ backgroundColor: GOLD.gold, paddingTop: 18, paddingBottom: 18 }}
            >
              <MessageCircle className="h-5 w-5" />
              احجز عبر واتساب
            </a>
            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border px-9 py-4 text-[16px] font-bold transition hover:bg-white/10 sm:w-auto"
              style={{ borderColor: `${GOLD.goldLight}88`, color: GOLD.onDark, paddingTop: 16, paddingBottom: 16 }}
            >
              <MapPin className="h-5 w-5" />
              عرض على الخريطة
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[360px]">
          <div
            className="absolute -inset-5 rounded-t-full rounded-b-[48px] opacity-70 blur-2xl"
            style={{ background: `linear-gradient(160deg, ${GOLD.gold}, transparent 70%)` }}
          />
          <div
            className="relative overflow-hidden rounded-t-full rounded-b-[34px] border-[3px]"
            style={{ borderColor: GOLD.goldLight, backgroundColor: "#FFFFFF" }}
          >
            <Image
              src={content.arch}
              alt="عيادات ليفنتالو"
              className="h-[380px] w-full object-cover sm:h-[500px]"
            />
          </div>
          <div
            className="absolute -bottom-5 start-4 rounded-2xl border px-5 py-3 text-[12.5px] font-bold shadow-xl"
            style={{ borderColor: GOLD.gold, backgroundColor: GOLD.cream, color: GOLD.goldDeep }}
          >
            مجمع أوركيد سنتر · الصحافة
          </div>
        </div>
      </div>
    </section>
  );
}