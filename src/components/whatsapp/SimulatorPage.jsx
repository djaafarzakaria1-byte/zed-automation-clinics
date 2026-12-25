import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarCheck2, Info, MessageSquare, ShieldCheck } from "lucide-react";
import WhatsAppSimulator from "@/components/whatsapp/WhatsAppSimulator";

const prettyPhone = "+966 55 000 0001";

export default function SimulatorPage({ clinicSlug = "levantalo" }) {
  const [needsHuman, setNeedsHuman] = useState(false);

  return (
    <div dir="rtl" className="min-h-screen bg-[#0b141a] font-body text-white">
      <header className="border-b border-white/10 bg-[#075E54]">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="font-heading text-[17px] font-extrabold">محاكي واتساب — {clinicSlug}</div>
              <div className="text-[11.5px] text-white/70">
                {needsHuman ? "المحادثة محوّلة لموظف" : "عرض تجريبي — بدون حفظ أي بيانات"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/c/$clinicSlug"
              params={{ clinicSlug }}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-[12px] font-bold transition hover:bg-white/10"
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              صفحة العيادة
            </Link>
            <Link
              to="/admin/$clinicSlug"
              params={{ clinicSlug }}
              className="rounded-full bg-white px-4 py-2 text-[12px] font-bold text-[#075E54] transition hover:bg-white/90"
            >
              لوحة العيادة
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 py-6 lg:grid-cols-[1fr_320px]">
        <WhatsAppSimulator mode="demo" clinicSlug={clinicSlug} writeToDb={false} onNeedsHuman={setNeedsHuman} />

        <aside className="space-y-4">
          <div className="rounded-[20px] border border-white/10 bg-white/[0.06] p-5">
            <div className="flex items-center gap-2 text-[13px] font-bold text-[#25D366]">
              <Info className="h-4 w-4" />
              عن المحاكي
            </div>
            <p className="mt-3 text-[12.5px] leading-7 text-white/70">
              محادثة واتساب شبيهة بالحقيقية لعرض النظام على العيادة قبل ربط رقمها. هذا وضع تجريبي: الردود
              من نفس وكيل العيادة، لكن أي حجز هنا للعرض فقط ولا يُحفظ في جدول المرضى أو الحجوزات.
            </p>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-white/[0.06] p-5">
            <div className="flex items-center gap-2 text-[13px] font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-[#25D366]" />
              بيانات الجلسة
            </div>
            <ul className="mt-3 space-y-2 text-[12px] text-white/70">
              <li className="flex items-center justify-between gap-2">
                <span>رقم الجلسة التجريبية</span>
                <span dir="ltr" className="font-bold text-white">{prettyPhone}</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>العيادة</span>
                <span className="font-bold text-white">{clinicSlug}</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>الحفظ</span>
                <span className="font-bold text-white">معطّل (تجريبي)</span>
              </li>
            </ul>
            <p className="mt-4 rounded-xl bg-white/5 px-3 py-2.5 text-[11px] leading-6 text-white/55">
              رقم الجلسة التجريبية معزول تماماً: لا يُنشئ مرضى ولا حجوزات ولا رسائل في السجل الحقيقي.
            </p>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-white/[0.06] p-5">
            <div className="text-[13px] font-bold text-white">جرّب تقول</div>
            <ul className="mt-3 space-y-2 text-[12px] leading-6 text-white/70">
              <li>«أبغى أحجز ليزر» ← يعرض أقرب المواعيد المتاحة</li>
              <li>«السبت 26 ديسمبر الساعة 1:00 مساءً» ← يحجز (تجريبي)</li>
              <li>«كم السعر؟» / «وين موقعكم؟» / «متى دوامكم؟»</li>
              <li>«أبغى ألغي موعدي» / «أبغى أأجل موعدي» / «تأكيد»</li>
              <li>«أبغى موظف» ← يحوّل المحادثة لموظف</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}