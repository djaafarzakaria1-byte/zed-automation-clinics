import { Gem, MessageCircle, Sparkles, Stethoscope } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { GOLD, OFFERS } from "@/lib/levantaloData";
import { whatsappDigits } from "@/lib/demoClinics";

const icons = [Sparkles, Gem, Stethoscope];

export default function LevantaloOffers({ clinic }) {
  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بمعرفة العروض الحالية.",
  )}`;

  return (
    <section id="offers" className="relative py-16 md:py-20" style={{ backgroundColor: GOLD.bg }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow="عروضنا" title="عروضنا" />
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {OFFERS.map((offer, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={offer.title} delay={i * 90}>
                <div
                  className="gold-shine flex h-full flex-col rounded-[22px] border p-6 text-center backdrop-blur-md transition duration-500 hover:-translate-y-1.5"
                  style={{
                    borderColor: GOLD.gold,
                    background: "linear-gradient(160deg, rgba(255,255,255,0.92), rgba(249,234,224,0.7))",
                    boxShadow: `0 26px 55px -38px ${GOLD.goldDeep}`,
                  }}
                >
                  <span
                    className="mx-auto grid h-12 w-12 place-items-center rounded-full"
                    style={{
                      background: `linear-gradient(140deg, ${GOLD.goldLight}, ${GOLD.gold})`,
                      color: "#FFFFFF",
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-[17px] font-extrabold" style={{ color: GOLD.goldDeep }}>
                    {offer.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[12.5px] leading-6" style={{ color: GOLD.muted }}>
                    {offer.body}
                  </p>
                  <p className="mt-4 text-[12px] font-bold" style={{ color: GOLD.gold }}>
                    عرض خاص - استفسر عبر واتساب
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-[12px] font-bold text-white transition hover:bg-[#1eb658]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    استفسر عبر واتساب
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}