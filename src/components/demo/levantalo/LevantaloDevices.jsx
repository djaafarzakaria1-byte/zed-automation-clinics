import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { DEVICES, GOLD } from "@/lib/levantaloData";

export default function LevantaloDevices() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  function goTo(i) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i];
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    setIndex(i);
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    Array.from(track.children).forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setIndex(best);
  }

  return (
    <section id="devices" className="relative py-16 md:py-20" style={{ backgroundColor: GOLD.soft }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow="أجهزتنا" title="أجهزتنا" />
        </Reveal>

        <div className="mt-8 flex items-center justify-between gap-3">
          <p className="text-[12px]" style={{ color: GOLD.muted }}>
            اسحب لعرض الأجهزة
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="السابق"
              onClick={() => goTo(Math.max(0, index - 1))}
              className="grid h-9 w-9 place-items-center rounded-full border bg-white transition hover:opacity-80"
              style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="التالي"
              onClick={() => goTo(Math.min(DEVICES.length - 1, index + 1))}
              className="grid h-9 w-9 place-items-center rounded-full border bg-white transition hover:opacity-80"
              style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {DEVICES.map((device) => (
            <div
              key={device.name}
              className="gold-shine w-[80%] shrink-0 snap-center rounded-[24px] border p-4 backdrop-blur-md transition duration-500 hover:-translate-y-1 sm:w-[46%] lg:w-[31%]"
              style={{
                borderColor: GOLD.gold,
                background: "linear-gradient(165deg, rgba(255,255,255,0.95), rgba(249,234,224,0.75))",
                boxShadow: `0 26px 55px -40px ${GOLD.goldDeep}`,
              }}
            >
              <div
                className="overflow-hidden rounded-t-full rounded-b-[18px] border bg-white"
                style={{ borderColor: GOLD.goldLight }}
              >
                <Image src={device.image} alt={device.name} fittingType="fit" className="h-56 w-full object-contain p-2" />
              </div>
              <h3 className="mt-4 text-center font-heading text-[16px] font-extrabold" style={{ color: GOLD.goldDeep }}>
                {device.name}
              </h3>
              <ol className="mt-3 space-y-1.5">
                {device.benefits.map((benefit, i) => (
                  <li key={benefit} className="flex gap-2 text-[12px] leading-6" style={{ color: GOLD.muted }}>
                    <span className="font-bold" style={{ color: GOLD.gold }}>
                      {i + 1}-
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
          {DEVICES.map((device, i) => (
            <button
              key={device.name}
              type="button"
              aria-label={device.name}
              onClick={() => goTo(i)}
              className="h-2 rounded-full transition-all"
              style={{
                width: i === index ? 22 : 8,
                backgroundColor: i === index ? GOLD.gold : GOLD.goldLight,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}