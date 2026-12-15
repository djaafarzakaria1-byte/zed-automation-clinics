import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { DOCTORS, GOLD } from "@/lib/levantaloData";

export default function LevantaloDoctors() {
  return (
    <section id="doctors" className="py-16 md:py-20" style={{ backgroundColor: GOLD.soft }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow="أطباؤنا" title="أطباؤنا" />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {DOCTORS.map((doctor, i) => (
            <Reveal key={doctor.name} delay={i * 70} className="text-center">
              <div className="group mx-auto w-full max-w-[180px]">
                <div
                  className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-[3px] shadow-[0_18px_40px_-24px_rgba(140,106,31,0.9)] transition duration-500 group-hover:scale-105 sm:h-32 sm:w-32"
                  style={{ borderColor: GOLD.gold, backgroundColor: "#FFFFFF" }}
                >
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover object-[30%_30%]"
                  />
                </div>
                <p className="mt-4 font-heading text-[13.5px] font-extrabold" style={{ color: GOLD.goldDeep }}>
                  {doctor.name}
                </p>
                <p className="mt-1 text-[11.5px]" style={{ color: GOLD.muted }}>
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