import { MessageCircle } from "lucide-react";
import { CLINICS, whatsappDigits } from "@/lib/demoClinics";
import { GOLD } from "@/lib/levantaloData";
import { useLevantaloContent } from "@/lib/levantaloContent";
import LevantaloHero from "@/components/demo/levantalo/LevantaloHero";
import LevantaloMarquee from "@/components/demo/levantalo/LevantaloMarquee";
import LevantaloOffers from "@/components/demo/levantalo/LevantaloOffers";
import LevantaloDevices from "@/components/demo/levantalo/LevantaloDevices";
import LevantaloBeforeAfter from "@/components/demo/levantalo/LevantaloBeforeAfter";
import LevantaloDoctors from "@/components/demo/levantalo/LevantaloDoctors";
import LevantaloVisitors from "@/components/demo/levantalo/LevantaloVisitors";
import LevantaloLocation from "@/components/demo/levantalo/LevantaloLocation";
import LevantaloBooking from "@/components/demo/levantalo/LevantaloBooking";
import LevantaloFloatWhatsApp from "@/components/demo/levantalo/LevantaloFloatWhatsApp";

const clinic = CLINICS.levantalo;

export default function LevantaloPage() {
  const content = useLevantaloContent();
  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بحجز موعد.",
  )}`;

  return (
    <div dir="rtl" className="min-h-screen font-body" style={{ backgroundColor: GOLD.cream, color: GOLD.ink }}>
      <header
        className="sticky top-0 z-40 border-b"
        style={{ borderColor: `${GOLD.gold}55`, backgroundColor: `${GOLD.mochaDeep}f2`, backdropFilter: "blur(14px)" }}
      >
        <div className="mx-auto flex h-[84px] w-full max-w-6xl items-center justify-between gap-4 px-5">
          <span className="font-heading text-[19px] font-extrabold tracking-[0.05em]" style={{ color: GOLD.goldLight }}>
            عيادات ليفنتالو
          </span>
          <nav className="hidden items-center gap-8 text-[15px] font-bold md:flex" style={{ color: `${GOLD.onDark}b3` }}>
            <a href="#offers" className="transition hover:opacity-70">عروضنا</a>
            <a href="#devices" className="transition hover:opacity-70">أجهزتنا</a>
            <a href="#results" className="transition hover:opacity-70">قبل وبعد</a>
            <a href="#doctors" className="transition hover:opacity-70">أطباؤنا</a>
            <a href="#location" className="transition hover:opacity-70">موقعنا</a>
          </nav>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-extrabold transition hover:opacity-90"
            style={{ backgroundColor: GOLD.gold, color: GOLD.mochaDeep }}
          >
            <MessageCircle className="h-4 w-4" />
            احجز عبر واتساب
          </a>
        </div>
      </header>

      <main>
        <LevantaloHero clinic={clinic} content={content} />
        <LevantaloMarquee />
        <LevantaloOffers clinic={clinic} />
        <LevantaloDevices />
        <LevantaloBeforeAfter />
        <LevantaloDoctors />
        <LevantaloVisitors />
        <LevantaloLocation clinic={clinic} />
        <LevantaloBooking clinic={clinic} />
      </main>

      <footer
        className="border-t py-10 pb-28 text-center"
        style={{ borderColor: `${GOLD.gold}55`, backgroundColor: GOLD.mochaDeep }}
      >
        <span className="text-[13px] font-bold tracking-[0.18em]" style={{ color: `${GOLD.onDark}99` }}>
          نظام Zednova
        </span>
      </footer>

      <LevantaloFloatWhatsApp phone={clinic.phone} />
    </div>
  );
}