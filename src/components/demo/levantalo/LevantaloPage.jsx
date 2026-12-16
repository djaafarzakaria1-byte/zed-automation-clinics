import { MessageCircle } from "lucide-react";
import { CLINICS, whatsappDigits } from "@/lib/demoClinics";
import { GOLD } from "@/lib/levantaloData";
import { LangProvider, useLang } from "@/lib/lang";
import { useLevantaloContent } from "@/lib/levantaloContent";
import LevantaloHero from "@/components/demo/levantalo/LevantaloHero";
import LevantaloMarquee from "@/components/demo/levantalo/LevantaloMarquee";
import LevantaloOffers from "@/components/demo/levantalo/LevantaloOffers";
import LevantaloDevices from "@/components/demo/levantalo/LevantaloDevices";
import LevantaloBeforeAfter from "@/components/demo/levantalo/LevantaloBeforeAfter";
import LevantaloWhy from "@/components/demo/levantalo/LevantaloWhy";
import LevantaloDoctors from "@/components/demo/levantalo/LevantaloDoctors";
import LevantaloVisitors from "@/components/demo/levantalo/LevantaloVisitors";
import LevantaloReviews from "@/components/demo/levantalo/LevantaloReviews";
import LevantaloLocation from "@/components/demo/levantalo/LevantaloLocation";
import LevantaloFaq from "@/components/demo/levantalo/LevantaloFaq";
import LevantaloBooking from "@/components/demo/levantalo/LevantaloBooking";
import LevantaloFloatWhatsApp from "@/components/demo/levantalo/LevantaloFloatWhatsApp";

const clinic = CLINICS.levantalo;

export default function LevantaloPage() {
  return (
    <LangProvider>
      <LevantaloView />
    </LangProvider>
  );
}

function LevantaloView() {
  const { tr, isEn, setLang } = useLang();
  const content = useLevantaloContent();

  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    tr("مرحباً عيادات ليفنتالو، أرغب بحجز موعد.", "Hello Levantalo Clinics, I would like to book an appointment."),
  )}`;

  const links = [
    { href: "#offers", label: tr("عروضنا", "Offers") },
    { href: "#devices", label: tr("أجهزتنا", "Devices") },
    { href: "#results", label: tr("قبل وبعد", "Before & after") },
    { href: "#doctors", label: tr("أطباؤنا", "Doctors") },
    { href: "#location", label: tr("موقعنا", "Location") },
    { href: "#faq", label: tr("أسئلة شائعة", "FAQ") },
  ];

  return (
    <div dir={isEn ? "ltr" : "rtl"} className="min-h-screen font-body" style={{ backgroundColor: GOLD.cream, color: GOLD.ink }}>
      <header
        className="sticky top-0 z-40 border-b"
        style={{ borderColor: `${GOLD.gold}55`, backgroundColor: `${GOLD.mochaDeep}f2`, backdropFilter: "blur(14px)" }}
      >
        <div className="mx-auto flex min-h-[84px] w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <span className="font-heading text-[19px] font-extrabold tracking-[0.05em]" style={{ color: GOLD.goldLight }}>
            {tr("عيادات ليفنتالو", "Levantalo Clinics")}
          </span>

          <nav className="hidden items-center gap-7 text-[14.5px] font-bold lg:flex" style={{ color: `${GOLD.onDark}b3` }}>
            {links.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:opacity-70">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div
              dir="ltr"
              className="inline-flex items-center gap-1 rounded-full border p-1"
              style={{ borderColor: `${GOLD.goldLight}66`, backgroundColor: "rgba(255,255,255,0.08)" }}
            >
              <button
                type="button"
                onClick={() => setLang("ar")}
                className="rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition"
                style={!isEn ? { backgroundColor: GOLD.gold, color: GOLD.mochaDeep } : { color: `${GOLD.onDark}99` }}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className="rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition"
                style={isEn ? { backgroundColor: GOLD.gold, color: GOLD.mochaDeep } : { color: `${GOLD.onDark}99` }}
              >
                English
              </button>
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full px-6 py-3 text-[14px] font-extrabold transition hover:opacity-90 sm:inline-flex"
              style={{ backgroundColor: GOLD.gold, color: GOLD.mochaDeep }}
            >
              <MessageCircle className="h-4 w-4" />
              {tr("احجز عبر واتساب", "Book on WhatsApp")}
            </a>
          </div>
        </div>
      </header>

      <main>
        <LevantaloHero clinic={clinic} content={content} />
        <LevantaloMarquee />
        <LevantaloOffers clinic={clinic} />
        <LevantaloDevices />
        <LevantaloBeforeAfter />
        <LevantaloWhy />
        <LevantaloDoctors clinic={clinic} />
        <LevantaloVisitors />
        <LevantaloReviews />
        <LevantaloLocation clinic={clinic} />
        <LevantaloFaq />
        <LevantaloBooking clinic={clinic} />
      </main>

      <footer
        className="border-t py-10 pb-28 text-center"
        style={{ borderColor: `${GOLD.gold}55`, backgroundColor: GOLD.mochaDeep }}
      >
        <span className="text-[13px] font-bold tracking-[0.18em]" style={{ color: `${GOLD.onDark}99` }}>
          {tr("نظام Zednova", "Zednova system")}
        </span>
      </footer>

      <LevantaloFloatWhatsApp phone={clinic.phone} />
    </div>
  );
}