import SectionHead from "@/components/demo/levantalo/SectionHead";
import DemoBookingForm from "@/components/demo/DemoBookingForm";
import { GOLD } from "@/lib/levantaloData";

export default function LevantaloBooking({ clinic }) {
  return (
    <section id="book" className="py-16 md:py-20" style={{ backgroundColor: GOLD.soft }}>
      <div className="mx-auto w-full max-w-3xl px-5">
        <SectionHead eyebrow="الحجز" title="احجز موعدك" />
        <p className="mt-4 text-center text-[13px] leading-7" style={{ color: GOLD.muted }}>
          اكتب بياناتك ونرسلها لك على واتساب العيادة مباشرة، ويُسجل الحجز في النظام.
        </p>
        <div className="mt-8">
          <DemoBookingForm clinic={clinic} />
        </div>
      </div>
    </section>
  );
}