import Media from "@/components/demo/levantalo/Media";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { GOLD } from "@/lib/levantaloData";
import { useLevantaloVisitors } from "@/lib/levantaloContent";
import { useLang } from "@/lib/lang";

export default function LevantaloVisitors() {
  const visitors = useLevantaloVisitors();
  const { tr, isEn } = useLang();

  return (
    <section id="visitors" className="py-28 md:py-36" style={{ backgroundColor: GOLD.cream }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow={tr("زارونا", "Our visitors")} title={tr("زارونا", "Our visitors")} />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-9 sm:grid-cols-2">
          {visitors.map((person, i) => (
            <Reveal key={`${person.name}-${i}`} delay={(i % 2) * 80}>
              <div
                className="gold-shine overflow-hidden rounded-[28px] border-[3px] bg-white p-2"
                style={{ borderColor: GOLD.gold, boxShadow: `0 44px 90px -70px ${GOLD.mochaDeep}` }}
              >
                <Media
                  src={person.image}
                  alt={isEn ? person.nameEn || person.name : person.name}
                  className="aspect-[4/5] w-full rounded-[22px] object-cover object-top"
                />
                <div className="px-4 py-5 text-center">
                  <p className="text-[13px] font-bold tracking-[0.14em]" style={{ color: GOLD.gold }}>
                    {tr("من ضيوفنا", "Among our guests")}
                  </p>
                  <p
                    className="mt-2.5 font-heading text-[18px] font-extrabold leading-snug sm:text-[20px]"
                    style={{ color: GOLD.goldDeep }}
                  >
                    {isEn ? person.nameEn || person.name : person.name}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}