import { Link } from "@tanstack/react-router";
import { Mail, Globe, MessageCircle, Instagram, CreditCard } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-sm font-bold text-white">Z</span>
            <span className="font-heading text-base font-bold">Zed Automation</span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] leading-7 text-muted-foreground">
            نظام حجز واتساب تلقائي لعيادات الأسنان والتجميل في الرياض. عيادة واحدة، فريق 3 إلى 15 شخص، ونتولى الباقي.
          </p>
        </div>

        <div>
          <h4 className="text-[12px] font-bold uppercase tracking-[0.15em] text-muted-foreground">تواصل</h4>
          <ul className="mt-4 space-y-3 text-[13px]">
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:hello@zednova.app" className="hover:text-primary">hello@zednova.app</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-primary" />
              <a href="https://zednova.app" target="_blank" rel="noreferrer" className="hover:text-primary">zednova.app</a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">WhatsApp Business</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[12px] font-bold uppercase tracking-[0.15em] text-muted-foreground">النظام</h4>
          <ul className="mt-4 space-y-3 text-[13px] text-muted-foreground">
            <li className="flex items-center gap-2.5"><Instagram className="h-4 w-4 text-primary" /> Instagram DM</li>
            <li className="flex items-center gap-2.5"><CreditCard className="h-4 w-4 text-primary" /> الدفع عبر Whop</li>
            <li><Link to="/crm" className="hover:text-primary">لوحة الـCRM</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-[11.5px] text-muted-foreground">
        © {new Date().getFullYear()} Zed Automation — الرياض، السعودية
      </div>
    </footer>
  );
}