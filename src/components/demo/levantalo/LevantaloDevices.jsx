import { Image } from "@/components/ui/image";
import SectionHead from "@/components/demo/levantalo/SectionHead";
import { DEVICE_IMAGE, DEVICES, GOLD } from "@/lib/levantaloData";

export default function LevantaloDevices() {
  return (
    <section id="devices" className="py-16 md:py-20" style={{ backgroundColor: GOLD.bg }}>
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead eyebrow="أجهزتنا" title="أجهزتنا" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DEVICES.map((device) => (
            <div
              key={device.name}
              className="flex flex-col overflow-hidden rounded-[22px] border transition duration-500 hover:-translate-y-1"
              style={{ borderColor: GOLD.line, backgroundColor: "#FFFCF9" }}
            >
              <div className="h-40 w-full overflow-hidden" style={{ backgroundColor: GOLD.soft }}>
                <Image src={DEVICE_IMAGE} alt={device.name} className="h-full w-full" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-[16px] font-extrabold leading-6" style={{ color: GOLD.goldDeep }}>
                  {device.name}
                </h3>
                <ol className="mt-3 flex-1 space-y-1.5">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}