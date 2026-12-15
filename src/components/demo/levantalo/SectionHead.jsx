import { GOLD } from "@/lib/levantaloData";

export default function SectionHead({ eyebrow, title }) {
  return (
    <div className="text-center">
      <span
        className="text-[11px] font-bold uppercase tracking-[0.28em]"
        style={{ color: GOLD.gold }}
      >
        {eyebrow}
      </span>
      <h2
        className="mt-3 font-heading text-[26px] font-extrabold leading-tight sm:text-[34px]"
        style={{ color: GOLD.goldDeep }}
      >
        {title}
      </h2>
      <span className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-12" style={{ backgroundColor: GOLD.goldLight }} />
        <span className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: GOLD.gold }} />
        <span className="h-px w-12" style={{ backgroundColor: GOLD.goldLight }} />
      </span>
    </div>
  );
}