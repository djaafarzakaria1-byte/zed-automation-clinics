import { Clock, Instagram, MapPin, Music2, Phone, Sparkles } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import { GOLD } from "@/lib/levantaloData";
import { whatsappDigits } from "@/lib/demoClinics";

export default function LevantaloLocation({ clinic }) {
  return (
    <section id="location" className="py-16 md:py-20" style={{ backgroundColor: GOLD.bg }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead eyebrow="موقعنا" title="موقعنا" />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[22px] border p-6 sm:p-8" style={{ borderColor: GOLD.line, backgroundColor: "#FFFDFB" }}>
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0" style={{ color: GOLD.gold }} />
              <p className="text-[13.5px] leading-7" style={{ color: GOLD.ink }}>
                {clinic.addressAr}
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0" style={{ color: GOLD.gold }} />
              <a href={`tel:${whatsappDigits(clinic.phone)}`} dir="ltr" className="text-[13.5px] font-bold" style={{ color: GOLD.goldDeep }}>
                {clinic.phone}
              </a>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <Instagram className="h-4 w-4 shrink-0" style={{ color: GOLD.gold }} />
              <a
                href={`https://www.instagram.com/${clinic.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="text-[13px]"
                style={{ color: GOLD.muted }}
              >
                @{clinic.instagram}
              </a>
              <Music2 className="ms-2 h-4 w-4 shrink-0" style={{ color: GOLD.gold }} />
              <a
                href={clinic.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="text-[13px]"
                style={{ color: GOLD.muted }}
              >
                TikTok
              </a>
            </div>

            <h3 className="mt-7 text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: GOLD.gold }}>
              ساعات العمل
            </h3>
            <ul className="mt-3 space-y-2">
              {clinic.hoursAr.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-[13px] leading-6" style={{ color: GOLD.ink }}>
                  <Clock className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: GOLD.gold }} />
                  {line}
                </li>
              ))}
            </ul>

            <h3 className="mt-7 text-[12px] font-bold uppercase tracking-[0.14em]" style={{ color: GOLD.gold }}>
              المزايا
            </h3>
            <ul className="mt-3 space-y-2">
              {clinic.amenitiesAr.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-[13px] leading-6" style={{ color: GOLD.ink }}>
                  <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0" style={{ color: GOLD.gold }} />
                  {line}
                </li>
              ))}
            </ul>

            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center rounded-full px-6 py-3 text-[13px] font-bold text-white transition hover:opacity-90"
              style={{ backgroundColor: GOLD.gold }}
            >
              افتح في خرائط جوجل
            </a>
          </div>

          <div className="overflow-hidden rounded-[22px] border" style={{ borderColor: GOLD.gold }}>
            <iframe
              title="خريطة موقع عيادات ليفنتالو"
              src={`https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}