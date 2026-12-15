import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { DEVICES, GOLD } from "@/lib/levantaloData";

function DevicePhoto({ src, alt }) {
  return (
    <div
      className="relative aspect-[100/128] w-full overflow-hidden rounded-t-full rounded-b-[24px] border bg-white"
      style={{ borderColor: GOLD.line }}
    >
      <img
        src={src}
        alt={alt}
        className="absolute left-0 top-0 w-[166.7%] max-w-none -translate-x-[20%] -translate-y-[19%]"
      />
    </div>
  );
}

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
    <section id="devices" className="py-28 md:py-36" style={{ backgroundColor: GOLD.cream }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHead eyebrow="أجهزتنا" title="أجهزتنا" />
        </Reveal>

        <div className="mt-14 flex items-center justify-between gap-4">
          <p className="text-[14px]" style={{ color: GOLD.muted }}>
            اسحب لعرض الأجهزة
          </p>
          <div className="flex gap-2.5">
            <button
              type="button"
              aria-label="السابق"
              onClick={() => goTo(Math.max(0, index - 1))}
              className="grid h-11 w-11 place-items-center rounded-full border-2 bg-white transition hover:opacity-80"
              style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="التالي"
              onClick={() => goTo(Math.min(DEVICES.length - 1, index + 1))}
              className="grid h-11 w-11 place-items-center rounded-full border-2 bg-white transition hover:opacity-80"
              style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={onScroll}
          className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {DEVICES.map((device) => (
            <div
              key={device.name}
              className="w-[85%] shrink-0 snap-center rounded-[28px] border bg-white p-6 transition duration-500 hover:-translate-y-1.5 sm:w-[48%] lg:w-[32%]"
              style={{
                borderColor: GOLD.line,
                boxShadow: `0 40px 80px -60px ${GOLD.mochaDeep}`,
              }}
            >
              <DevicePhoto src={device.image} alt={device.name} />
              <h3 className="mt-7 text-center font-heading text-[24px] font-extrabold" style={{ color: GOLD.goldDeep }}>
                {device.name}
              </h3>
              <ol className="mt-5 space-y-2.5">
                {device.benefits.map((benefit, i) => (
                  <li key={benefit} className="flex gap-2.5 text-[15px] leading-8" style={{ color: GOLD.muted }}>
                    <span className="font-extrabold" style={{ color: GOLD.gold }}>
                      {i + 1}-
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {DEVICES.map((device, i) => (
            <button
              key={device.name}
              type="button"
              aria-label={device.name}
              onClick={() => goTo(i)}
              className="h-2.5 rounded-full transition-all"
              style={{
                width: i === index ? 30 : 10,
                backgroundColor: i === index ? GOLD.goldDeep : GOLD.goldLight,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}