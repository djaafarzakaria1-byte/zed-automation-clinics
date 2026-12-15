import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { GALLERY, GOLD } from "@/lib/levantaloData";

export default function LevantaloVisitors() {
  return (
    <section id="visitors" className="py-28 md:py-36" style={{ backgroundColor: GOLD.creamSoft }}>
      <div className="mx-auto w-full max-w-5xl px-5">
        <Reveal>
          <SectionHead eyebrow="زارونا" title="زارونا" />
        </Reveal>
        <p className="mt-8 text-center text-[16px]" style={{ color: GOLD.muted }}>
          تشرفنا بزيارتهم
        </p>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2">
          {GALLERY.map((src, i) => (
            <Reveal key={src} delay={i * 60}>
              <div
                className="gold-shine overflow-hidden rounded-[26px] border-[3px] bg-white p-1.5"
                style={{ borderColor: GOLD.gold, boxShadow: `0 40px 80px -64px ${GOLD.mochaDeep}` }}
              >
                <Image src={src} alt="" className="aspect-[4/3] h-full w-full rounded-[20px] object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}