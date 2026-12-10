import { BellRing, CalendarCheck2, GraduationCap, MessageCircle, Repeat2, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";

const icons = [MessageCircle, CalendarCheck2, BellRing, Repeat2, Users, GraduationCap];

const illustrations = [
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/47b48a822f292a93b8e5c9df2fb37317_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/a82a78a874a63bf6ab4ed33c6c426897_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/9e63a61e656a12577f608e27b39d037e_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/4a997ed9ef68c182e1062cc1f78a0dbf_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/2199c12847638d662deda35158832680_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/7067b299d45a7aef63d8667a671a035d_generated_image.png",
];

const photos = [
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/678b751e728bd5922176a601eba7f0d7_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/0015c3ff79be167d3d25c834e8d6263e_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/e7073301f8788a9a5455b606e3b42121_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/91f6db21887e5a748d60d01e4eadc439_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/7bf262ffec78b4d8dfecd2776aa04307_generated_image.png",
  "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/030b2685ef3a8234b4b7af0f24a51a96_generated_image.png",
];

export default function Features({ items }) {
  return (
    <section id="features" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-primary/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[360px] w-[360px] rounded-full bg-[#7B3FB0]/[0.07] blur-3xl" />

      <div className="wrap relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">المميزات</span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-[42px]">
            كل شي يحتاجه استقبال عيادتك… <span className="text-gradient-dark">تلقائي</span>
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-muted-foreground">
            نظام واحد يجمع الردود والحجوزات والتذكيرات والمتابعة، بدل ما يضيع المريض بين الواتساب والاتصالات.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <div className="card-lux card-lift group flex h-full flex-col overflow-hidden">
                  <div className="relative h-44 w-full overflow-hidden">
                    <Image
                      src={photos[i % photos.length]}
                      alt={f.title}
                      className="h-full w-full transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="relative h-40 w-full bg-[#F5F0FB]">
                    <Image
                      src={illustrations[i % illustrations.length]}
                      alt={f.title}
                      fittingType="fit"
                      className="h-full w-full transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 pt-5">
                    <span className="icon-orb h-12 w-12 transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-heading text-[17px] font-bold leading-7">{f.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-7 text-muted-foreground">{f.body}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}