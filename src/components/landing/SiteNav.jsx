import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/85 backdrop-blur-xl">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-lg font-bold text-white shadow-[0_10px_20px_-10px_rgba(91,44,138,0.8)]">
            Z
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-base font-bold tracking-tight">Zed Automation</span>
            <span className="block text-[11px] text-muted-foreground">عيادات الرياض</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#features" className="transition hover:text-primary">المميزات</a>
          <a href="#offer" className="transition hover:text-primary">العرض</a>
          <a href="#book" className="transition hover:text-primary">احجز عرض</a>
          <Link to="/crm" className="transition hover:text-primary">CRM</Link>
        </nav>

        <a href="#book" className="btn-primary !px-5 !py-2.5 !text-[13px]">
          احجز عرض تجريبي
          <ArrowLeft className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}