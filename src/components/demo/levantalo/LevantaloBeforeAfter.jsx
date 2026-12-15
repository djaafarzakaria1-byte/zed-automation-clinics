import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import Reveal from "@/components/ui/Reveal";
import { GOLD, RESULTS } from "@/lib/levantaloData";

function CompareSlider({ item }) {
  const [pos, setPos] = useState(52);
  const boxRef = useRef(null);
  const dragging = useRef(false);

  function move(clientX) {
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, next)));
  }

  return (
    <div
      ref={boxRef}
      dir="ltr"
      className="relative aspect-[4/5] w-full touch-none select-none overflow-hidden rounded-[24px] border-[3px]"
      style={{ borderColor: GOLD.gold, backgroundColor: GOLD.soft }}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) move(e.clientX);
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerCancel={() => {
        dragging.current = false;
      }}
    >
      <Image src={item.after} alt="بعد" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={item.before} alt="قبل" className="h-full w-full object-cover" />
      </div>

      <span
        className="absolute left-3 top-3 rounded-full px-3 py-1 text-[10.5px] font-bold text-white"
        style={{ backgroundColor: `${GOLD.goldDeep}cc` }}
      >
        قبل
      </span>
      <span
        className="absolute right-3 top-3 rounded-full px-3 py-1 text-[10.5px] font-bold text-white"
        style={{ backgroundColor: `${GOLD.gold}cc` }}
      >
        بعد
      </span>

      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <span className="absolute inset-y-0 -ml-[1px] w-[2px]" style={{ backgroundColor: GOLD.gold }} />
        <span
          className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-white text-[12px] font-bold shadow-lg"
          style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
        >
          ↔
        </span>
      </div>
    </div>
  );
}

export default function LevantaloBeforeAfter() {
  const [index, setIndex] = useState(0);
  const item = RESULTS[index];

  return (
    <section id="results" className="py-16 md:py-20" style={{ backgroundColor: GOLD.bg }}>
      <div className="mx-auto w-full max-w-5xl px-5">
        <Reveal>
          <SectionHead eyebrow="قبل وبعد" title="قبل وبعد" />
        </Reveal>
        <p className="mt-4 text-center text-[12.5px]" style={{ color: GOLD.muted }}>
          نتائج حقيقية من عملائنا — اسحب الخط الذهبي للمقارنة
        </p>

        <div className="mx-auto mt-8 max-w-sm">
          <CompareSlider key={item.label} item={item} />
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="السابق"
            onClick={() => setIndex((i) => (i === 0 ? RESULTS.length - 1 : i - 1))}
            className="grid h-9 w-9 place-items-center rounded-full border bg-white transition hover:opacity-80"
            style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="min-w-[110px] text-center text-[12.5px] font-bold" style={{ color: GOLD.goldDeep }}>
            {item.label}
          </span>
          <button
            type="button"
            aria-label="التالي"
            onClick={() => setIndex((i) => (i === RESULTS.length - 1 ? 0 : i + 1))}
            className="grid h-9 w-9 place-items-center rounded-full border bg-white transition hover:opacity-80"
            style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5">
          {RESULTS.map((row, i) => (
            <button
              key={row.label}
              type="button"
              aria-label={row.label}
              onClick={() => setIndex(i)}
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