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
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src={content.banner} alt="" className="h-full w-full object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(253,246,241,0.9) 0%, rgba(253,246,241,0.6) 45%, #FDF6F1 100%)",
          }}
        />
      </div>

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
              backgroundColor: GOLD.gold,
              animationDelay: p.delay,
              boxShadow: `0 0 10px ${GOLD.gold}`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
        <div className="text-center md:text-start">
          <div
            className="flex items-center justify-center gap-2 text-[10.5px] font-bold tracking-[0.3em] md:justify-start"
            style={{ color: GOLD.gold }}
          >
            <span className="h-px w-8" style={{ backgroundColor: GOLD.goldLight }} />
            LEVANTALO
          </div>

          <h1
            className="mt-4 font-heading text-[38px] font-extrabold leading-[1.15] sm:text-[52px] md:text-[60px]"
            style={{
              backgroundImage: `linear-gradient(120deg, ${GOLD.goldDeep} 0%, ${GOLD.gold} 48%, #D9B960 100%)`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {content.title}
          </h1>

          <p className="mt-3 text-[13.5px] font-semibold" style={{ color: GOLD.muted }}>
            {content.subtitle}
          </p>

          <span
            className="mt-5 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-semibold"
            style={{ borderColor: GOLD.goldLight, backgroundColor: "#FFFFFF", color: GOLD.goldDeep }}
          >
            <span className="inline-flex items-center gap-0.5" style={{ color: GOLD.gold }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5" fill="currentColor" />
              ))}
            </span>
            {clinic.rating} من 5
            <span className="font-normal" style={{ color: GOLD.muted }}>
              ({clinic.reviews} تقييم)
            </span>
          </span>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="zed-pulse inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#1eb658] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              احجز عبر واتساب
            </a>
            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-sm font-bold transition hover:opacity-80 sm:w-auto"
              style={{ borderColor: GOLD.gold, color: GOLD.goldDeep, backgroundColor: "#FFFFFF" }}
            >
              <MapPin className="h-4 w-4" />
              عرض على الخريطة
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[330px]">
          <div
            className="absolute -inset-4 rounded-t-full rounded-b-[40px] opacity-70 blur-2xl"
            style={{ background: `linear-gradient(160deg, ${GOLD.goldLight}, transparent 70%)` }}
          />
          <div
            className="relative overflow-hidden rounded-t-full rounded-b-[32px] border-[3px]"
            style={{ borderColor: GOLD.gold, backgroundColor: "#FFFFFF" }}
          >
            <Image
              src={content.arch}
              alt="عيادات ليفنتالو"
              className="h-[330px] w-full object-cover sm:h-[430px]"
            />
          </div>
          <div
            className="absolute -bottom-4 start-4 rounded-2xl border px-4 py-2 text-[11px] font-bold shadow-lg"
            style={{ borderColor: GOLD.goldLight, backgroundColor: "#FFFFFF", color: GOLD.goldDeep }}
          >
            مجمع أوركيد سنتر · الصحافة
          </div>
        </div>
      </div>
    </section>
  );
}