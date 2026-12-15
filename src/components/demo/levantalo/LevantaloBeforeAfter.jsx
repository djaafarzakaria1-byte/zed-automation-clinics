import { ImageIcon } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import { GOLD } from "@/lib/levantaloData";

const SLOTS = [1, 2, 3];

export default function LevantaloBeforeAfter() {
  return (
    <section id="results" className="py-16 md:py-20" style={{ backgroundColor: GOLD.bg }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead eyebrow="قبل وبعد" title="قبل وبعد" />
        <p className="mt-4 text-center text-[12.5px]" style={{ color: GOLD.muted }}>
          نتائج حقيقية من عملائنا
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {SLOTS.map((slot) => (
            <div
              key={slot}
              className="overflow-hidden rounded-[22px] border"
              style={{ borderColor: GOLD.gold, backgroundColor: "#FFFDFB" }}
            >
              <div className="relative grid h-56 grid-cols-2">
                <div
                  className="grid place-items-center border-e border-dashed"
                  style={{ borderColor: GOLD.goldLight, backgroundColor: GOLD.soft }}
                >
                  <div className="text-center">
                    <ImageIcon className="mx-auto h-6 w-6" style={{ color: `${GOLD.gold}80` }} />
                    <span className="mt-2 block text-[11px] font-bold" style={{ color: GOLD.goldDeep }}>
                      قبل
                    </span>
                  </div>
                </div>
                <div className="grid place-items-center" style={{ backgroundColor: GOLD.softDeep }}>
                  <div className="text-center">
                    <ImageIcon className="mx-auto h-6 w-6" style={{ color: `${GOLD.gold}80` }} />
                    <span className="mt-2 block text-[11px] font-bold" style={{ color: GOLD.goldDeep }}>
                      بعد
                    </span>
                  </div>
                </div>
                <span
                  className="absolute start-1/2 top-1/2 grid h-9 w-9 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-white text-[10px] font-bold"
                  style={{ borderColor: GOLD.gold, color: GOLD.goldDeep }}
                >
                  ↔
                </span>
              </div>
              <p className="px-4 py-3 text-center text-[11px]" style={{ color: GOLD.muted }}>
                مكان مخصص لصور قبل وبعد
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}