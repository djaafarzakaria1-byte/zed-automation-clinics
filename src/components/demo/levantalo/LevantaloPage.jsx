import { MessageCircle } from "lucide-react";
import { CLINICS, whatsappDigits } from "@/lib/demoClinics";
import { GOLD } from "@/lib/levantaloData";
import LevantaloHero from "@/components/demo/levantalo/LevantaloHero";
import LevantaloOffers from "@/components/demo/levantalo/LevantaloOffers";
import LevantaloDevices from "@/components/demo/levantalo/LevantaloDevices";
import LevantaloDoctors from "@/components/demo/levantalo/LevantaloDoctors";
import LevantaloBeforeAfter from "@/components/demo/levantalo/LevantaloBeforeAfter";
import LevantaloVisitors from "@/components/demo/levantalo/LevantaloVisitors";
import LevantaloLocation from "@/components/demo/levantalo/LevantaloLocation";
import LevantaloBooking from "@/components/demo/levantalo/LevantaloBooking";

const clinic = CLINICS.levantalo;

export default function LevantaloPage() {
  const waLink = `https://wa.me/${whatsappDigits(clinic.phone)}?text=${encodeURIComponent(
    "مرحباً عيادات ليفنتالو، أرغب بحجز موعد.",
  )}`;

  return (
    <div dir="rtl" className="min-h-screen font-body" style={{ backgroundColor: GOLD.bg, color: GOLD.ink }}>
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-md"
        style={{ borderColor: GOLD.line, backgroundColor: `${GOLD.bg}e6` }}
      >
        <div className="mx-auto flex h-[70px] w-full max-w-6xl items-center justify-between gap-3 px-5">
          <span className="font-heading text-[15px] font-extrabold tracking-[0.06em]" style={{ color: GOLD.goldDeep }}>
            عيادات ليفنتالو
          </span>
          <nav className="hidden items-center gap-6 text-[12.5px] font-semibold md:flex" style={{ color: GOLD.muted }}>
            <a href="#offers" className="transition hover:opacity-70">عروضنا</a>
            <a href="#devices" className="transition hover:opacity-70">أجهزتنا</a>
            <a href="#doctors" className="transition hover:opacity-70">أطباؤنا</a>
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
        <LevantaloHero clinic={clinic} />
        <LevantaloOffers clinic={clinic} />
        <LevantaloDevices />
        <LevantaloDoctors />
        <LevantaloBeforeAfter />
        <LevantaloVisitors />
        <LevantaloLocation clinic={clinic} />
        <LevantaloBooking clinic={clinic} />
      </main>

      <footer className="border-t py-6 text-center" style={{ borderColor: GOLD.line }}>
        <span className="text-[10.5px]" style={{ color: GOLD.muted }}>
          نظام Zednova
        </span>
      </footer>
    </div>
  );
}