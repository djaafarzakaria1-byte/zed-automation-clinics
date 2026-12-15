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
    <section
      id="offers"
      className="relative py-28 md:py-36"
      style={{ background: `linear-gradient(180deg, ${GOLD.mochaMid} 0%, ${GOLD.mocha} 100%)` }}
    >
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow="عروضنا" title="عروضنا" onDark />
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-3">
          {OFFERS.map((offer, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={offer.title} delay={i * 110}>
                <div
                  className="gold-shine flex h-full flex-col rounded-[26px] border p-8 text-center backdrop-blur-md transition duration-500 hover:-translate-y-2"
                  style={{
                    borderColor: `${GOLD.goldLight}80`,
                    background: "linear-gradient(165deg, rgba(255,255,255,0.14), rgba(255,255,255,0.05))",
                    boxShadow: "0 34px 70px -46px #000000",
                  }}
                >
                  <span
                    className="mx-auto grid h-16 w-16 place-items-center rounded-full"
                    style={{
                      background: `linear-gradient(140deg, ${GOLD.goldLight}, ${GOLD.gold})`,
                      color: GOLD.mochaDeep,
                    }}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-heading text-[26px] font-extrabold" style={{ color: GOLD.goldLight }}>
                    {offer.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-8" style={{ color: `${GOLD.onDark}cc` }}>
                    {offer.body}
                  </p>
                  <p className="mt-6 text-[14px] font-extrabold" style={{ color: GOLD.goldLight }}>
                    عرض خاص - استفسر عبر واتساب
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[14px] font-extrabold transition hover:opacity-90"
                    style={{ backgroundColor: GOLD.gold, color: GOLD.mochaDeep }}
                  >
                    <MessageCircle className="h-4 w-4" />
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