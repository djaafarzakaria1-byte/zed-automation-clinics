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
      className="relative aspect-[4/5] w-full touch-none select-none overflow-hidden rounded-[28px] border-[3px]"
      style={{ borderColor: GOLD.gold, backgroundColor: GOLD.creamSoft }}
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
        className="absolute left-4 top-4 rounded-full px-4 py-1.5 text-[12px] font-extrabold text-white"
        style={{ backgroundColor: `${GOLD.mochaDeep}cc` }}
      >
        قبل
      </span>
      <span
        className="absolute right-4 top-4 rounded-full px-4 py-1.5 text-[12px] font-extrabold text-white"
        style={{ backgroundColor: `${GOLD.goldDeep}cc` }}
      >
        بعد
      </span>

      <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
        <span className="absolute inset-y-0 -ml-[1.5px] w-[3px]" style={{ backgroundColor: GOLD.gold }} />
        <span
          className="absolute top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] bg-white text-[15px] font-extrabold shadow-xl"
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
    <section id="results" className="py-28 md:py-36" style={{ backgroundColor: GOLD.creamSoft }}>
      <div className="mx-auto w-full max-w-5xl px-5">
        <Reveal>
          <SectionHead eyebrow="قبل وبعد" title="قبل وبعد" />
        </Reveal>
        <p className="mt-8 text-center text-[16px] leading-8" style={{ color: GOLD.muted }}>
          نتائج حقيقية من عملائنا — اسحب الخط الذهبي للمقارنة
        </p>

        <div className="mx-auto mt-12 max-w-lg">
          <CompareSlider key={item.label} item={item} />
        </div>

        <div className="mt-9 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="السابق"
            onClick={() => setIndex((i) => (i === 0 ? RESULTS.length - 1 : i - 1))}
            className="grid h-11 w-11 place-items-center rounded-full border-2 bg-white transition hover:opacity-80"
            style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <span className="min-w-[150px] text-center text-[17px] font-extrabold" style={{ color: GOLD.goldDeep }}>
            {item.label}
          </span>
          <button
            type="button"
            aria-label="التالي"
            onClick={() => setIndex((i) => (i === RESULTS.length - 1 ? 0 : i + 1))}
            className="grid h-11 w-11 place-items-center rounded-full border-2 bg-white transition hover:opacity-80"
            style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {RESULTS.map((row, i) => (
            <button
              key={row.label}
              type="button"
              aria-label={row.label}
              onClick={() => setIndex(i)}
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