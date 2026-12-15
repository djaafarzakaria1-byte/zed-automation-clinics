import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { DOCTORS, GOLD } from "@/lib/levantaloData";

export default function LevantaloDoctors() {
  return (
    <section id="doctors" className="py-28 md:py-36" style={{ backgroundColor: GOLD.cream }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow="أطباؤنا" title="أطباؤنا" />
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {DOCTORS.map((doctor, i) => (
            <Reveal key={doctor.name} delay={i * 80} className="text-center">
              <div className="group mx-auto w-full max-w-[210px]">
                <div
                  className="relative mx-auto h-36 w-36 overflow-hidden rounded-full border-[3px] shadow-[0_26px_55px_-32px_rgba(138,100,22,0.9)] transition duration-500 group-hover:scale-105 sm:h-40 sm:w-40"
                  style={{ borderColor: GOLD.gold, backgroundColor: "#FFFFFF" }}
                >
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover object-[30%_30%]"
                  />
                </div>
                <p className="mt-6 font-heading text-[17px] font-extrabold" style={{ color: GOLD.goldDeep }}>
                  {doctor.name}
                </p>
                <p className="mt-1.5 text-[14px]" style={{ color: GOLD.muted }}>
                  {doctor.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}