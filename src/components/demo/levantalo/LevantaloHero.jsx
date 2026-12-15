import { MapPin, MessageCircle, Star } from "lucide-react";
import { GOLD } from "@/lib/levantaloData";
import { whatsappDigits } from "@/lib/demoClinics";

export default function LevantaloHero({ clinic }) {
  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بحجز موعد.",
  )}`;

  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 420px at 80% 0%, #FBEDE2 0%, transparent 60%), radial-gradient(700px 380px at 10% 100%, #F9E7DC 0%, transparent 65%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 start-1/3 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: `${GOLD.goldLight}66` }}
      />
      <div
        className="pointer-events-none absolute bottom-0 end-0 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: `${GOLD.softDeep}99` }}
      />

      <div className="relative mx-auto max-w-4xl px-5 py-16 text-center md:py-24">
        <div className="flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.2em]" style={{ color: GOLD.gold }}>
          <span className="h-px w-10" style={{ backgroundColor: GOLD.goldLight }} />
          LEVANTALO
          <span className="h-px w-10" style={{ backgroundColor: GOLD.goldLight }} />
        </div>

        <h1
          className="mt-5 font-heading text-[38px] font-extrabold leading-[1.15] sm:text-[58px]"
          style={{
            backgroundImage: `linear-gradient(120deg, ${GOLD.goldDeep} 0%, ${GOLD.gold} 45%, #D8B85F 100%)`,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          عيادات ليفنتالو
        </h1>

        <p className="mt-4 text-[13.5px] font-medium" style={{ color: GOLD.muted }}>
          جلدية · ليزر · بشرة · تجميل · أسنان
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-semibold"
            style={{ borderColor: GOLD.goldLight, backgroundColor: "#FFFFFF", color: GOLD.goldDeep }}
          >
            <span className="inline-flex items-center gap-0.5" style={{ color: GOLD.gold }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5" fill={i < 5 ? "currentColor" : "none"} />
              ))}
            </span>
            {clinic.rating} من 5
            <span className="font-normal" style={{ color: GOLD.muted }}>
              ({clinic.reviews} تقييم)
            </span>
          </span>
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_35px_-18px_rgba(37,211,102,0.9)] transition hover:bg-[#1eb658] sm:w-auto"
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
    </section>
  );
}