import SectionHead from "@/components/demo/levantalo/SectionHead";
import LevantaloBookingForm from "@/components/demo/levantalo/LevantaloBookingForm";
import Reveal from "@/components/ui/Reveal";
import { GOLD } from "@/lib/levantaloData";

export default function LevantaloBooking({ clinic }) {
  return (
    <section id="book" className="py-28 md:py-36" style={{ backgroundColor: GOLD.creamSoft }}>
      <div className="mx-auto w-full max-w-5xl px-5">
        <Reveal>
          <SectionHead eyebrow="الحجز" title="احجز موعدك" />
        </Reveal>
        <p className="mx-auto mt-8 max-w-2xl text-center text-[16px] leading-8" style={{ color: GOLD.muted }}>
          اكتب بياناتك ونرسلها لك على واتساب العيادة مباشرة، ويُسجل الحجز في النظام.
        </p>

        <Reveal delay={120}>
          <div
            className="mt-14 rounded-[32px] border bg-white p-8 sm:p-12"
            style={{ borderColor: GOLD.line, boxShadow: `0 50px 100px -70px ${GOLD.mochaDeep}` }}
          >
            <LevantaloBookingForm clinic={clinic} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}