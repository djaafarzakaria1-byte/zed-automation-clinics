import { GOLD, SPECIALTIES } from "@/lib/levantaloData";

export default function LevantaloMarquee() {
  const row = [...SPECIALTIES, ...SPECIALTIES];

  return (
    <div
      dir="ltr"
      className="relative overflow-hidden border-y py-3"
      style={{ borderColor: GOLD.goldLight, backgroundColor: GOLD.soft }}
    >
      <div className="zed-marquee flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-5 text-[12px] font-bold" style={{ color: GOLD.goldDeep }}>
              {item}
            </span>
            <span className="h-1 w-1 rounded-full" style={{ backgroundColor: GOLD.gold }} />
          </span>
        ))}
      </div>
    </div>
  );
}