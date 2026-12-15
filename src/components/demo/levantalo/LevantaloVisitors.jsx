import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { GALLERY, GOLD } from "@/lib/levantaloData";

export default function LevantaloVisitors() {
  return (
    <section id="visitors" className="py-16 md:py-20" style={{ backgroundColor: GOLD.bg }}>
      <div className="mx-auto w-full max-w-5xl px-5">
        <Reveal>
          <SectionHead eyebrow="زارونا" title="زارونا" />
        </Reveal>
        <p className="mt-4 text-center text-[12.5px]" style={{ color: GOLD.muted }}>
          تشرفنا بزيارتهم
        </p>

        <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
          {GALLERY.map((src, i) => (
            <Reveal key={src} delay={i * 50}>
              <div
                className="gold-shine overflow-hidden rounded-[16px] border"
                style={{ borderColor: GOLD.goldLight, backgroundColor: GOLD.soft }}
              >
                <Image src={src} alt="" className="aspect-square h-full w-full object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}