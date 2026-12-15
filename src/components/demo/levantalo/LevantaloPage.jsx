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
    <div dir="rtl" className="min-h-screen font-body" style={{ backgroundColor: GOLD.bg, color: GOLD.ink }}>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{ borderColor: GOLD.line, backgroundColor: `${GOLD.bg}d9` }}
      >
        <div className="mx-auto flex h-[70px] w-full max-w-6xl items-center justify-between gap-3 px-5">
          <span className="font-heading text-[15px] font-extrabold tracking-[0.06em]" style={{ color: GOLD.goldDeep }}>
            عيادات ليفنتالو
          </span>
          <nav className="hidden items-center gap-6 text-[12.5px] font-semibold md:flex" style={{ color: GOLD.muted }}>
            <a href="#offers" className="transition hover:opacity-70">عروضنا</a>
            <a href="#devices" className="transition hover:opacity-70">أجهزتنا</a>
            <a href="#doctors" className="transition hover:opacity-70">أطباؤنا</a>
            <a href="#results" className="transition hover:opacity-70">قبل وبعد</a>
            <a href="#location" className="transition hover:opacity-70">موقعنا</a>
          </nav>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2.5 text-[12px] font-bold text-white transition hover:bg-[#1eb658]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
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

      <footer className="border-t py-6 pb-24 text-center" style={{ borderColor: GOLD.line }}>
        <span className="text-[10.5px]" style={{ color: GOLD.muted }}>
          نظام Zednova
        </span>
      </footer>

      <LevantaloFloatWhatsApp phone={clinic.phone} />
    </div>
  );
}