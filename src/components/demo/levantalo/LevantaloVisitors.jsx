import { ImageIcon } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import { GOLD } from "@/lib/levantaloData";

const SLOTS = [1, 2, 3];

export default function LevantaloVisitors() {
  return (
    <section id="visitors" className="py-16 md:py-20" style={{ backgroundColor: GOLD.soft }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead eyebrow="زارونا" title="زارونا" />
        <p className="mt-4 text-center text-[12.5px]" style={{ color: GOLD.muted }}>
          تشرفنا بزيارتهم
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {SLOTS.map((slot) => (
            <div
              key={slot}
              className="grid h-52 place-items-center rounded-[22px] border border-dashed"
              style={{ borderColor: GOLD.gold, backgroundColor: "#FFFDFB" }}
            >
              <div className="text-center">
                <ImageIcon className="mx-auto h-8 w-8" style={{ color: `${GOLD.gold}80` }} />
                <span className="mt-2 block text-[11px]" style={{ color: GOLD.muted }}>
                  مكان مخصص للصورة
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}