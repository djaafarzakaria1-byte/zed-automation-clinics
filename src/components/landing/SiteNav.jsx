import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export default function SiteNav() {
  return (
    <header className="site-header sticky top-0 z-40 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-lg font-bold text-primary">
            Z
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-bold tracking-tight text-white">Zed Automation</span>
            <span className="block text-[11px] text-white/60">عيادات الرياض</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/75 md:flex">
          <a href="#features" className="transition hover:text-white">المميزات</a>
          <a href="#offer" className="transition hover:text-white">العرض</a>
          <a href="#book" className="transition hover:text-white">احجز عرض</a>
          <Link to="/crm" className="transition hover:text-white">CRM</Link>
        </nav>

        <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-primary transition hover:bg-white/90">
          احجز عرض تجريبي
          <ArrowLeft className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}