import { Gem, MessageCircle, Sparkles, Stethoscope } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import { GOLD, OFFERS } from "@/lib/levantaloData";
import { whatsappDigits } from "@/lib/demoClinics";

const icons = [Sparkles, Gem, Stethoscope];

export default function LevantaloOffers({ clinic }) {
  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بمعرفة العروض الحالية.",
  )}`;

  return (
    <section id="offers" className="py-16 md:py-20" style={{ backgroundColor: GOLD.soft }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead eyebrow="عروضنا" title="عروضنا" />

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {OFFERS.map((offer, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div
                key={offer.title}
                className="flex flex-col rounded-[22px] border p-6 text-center transition duration-500 hover:-translate-y-1"
                style={{
                  borderColor: GOLD.gold,
                  backgroundColor: "#FFFDFB",
                  boxShadow: `0 24px 50px -34px ${GOLD.goldDeep}`,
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
            );
          })}
        </div>
      </div>
    </section>
  );
}