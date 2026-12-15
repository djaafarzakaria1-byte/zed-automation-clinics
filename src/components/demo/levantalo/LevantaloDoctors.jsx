import { User } from "lucide-react";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import { DOCTOR_ROLES, GOLD } from "@/lib/levantaloData";

export default function LevantaloDoctors() {
  return (
    <section id="doctors" className="py-16 md:py-20" style={{ backgroundColor: GOLD.soft }}>
      <div className="mx-auto w-full max-w-5xl px-5">
        <SectionHead eyebrow="أطباؤنا" title="أطباؤنا" />

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {DOCTOR_ROLES.map((role) => (
            <div
              key={role}
              className="rounded-[22px] border p-5 text-center"
              style={{ borderColor: GOLD.gold, backgroundColor: "#FFFDFB" }}
            >
              <div
                className="grid h-40 w-full place-items-center rounded-[16px] border border-dashed"
                style={{ borderColor: GOLD.goldLight, backgroundColor: GOLD.soft }}
              >
                <User className="h-10 w-10" style={{ color: `${GOLD.gold}99` }} />
              </div>
              <p className="mt-4 font-heading text-[14.5px] font-bold" style={{ color: GOLD.goldDeep }}>
                {role}
              </p>
              <p className="mt-1 text-[11.5px]" style={{ color: GOLD.muted }}>
                الصورة والاسم يُضافان لاحقاً
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}