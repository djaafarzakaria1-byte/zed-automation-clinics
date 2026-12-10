import { BellRing, CalendarCheck2, GraduationCap, MessageCircle, Repeat2, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";

const icons = [MessageCircle, CalendarCheck2, BellRing, Repeat2, Users, GraduationCap];

const gallery = [
  {
    src: "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/63f8ddd00bb225f83b05b46275b904e3_generated_image.png",
    alt: "طبيبة أسنان تعالج مريضة في عيادة حديثة",
    label: "عيادات الأسنان",
  },
  {
    src: "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/7db68c247b7c777d4cb17da35e4bddce_generated_image.png",
    alt: "جلسة عناية بالبشرة في مركز تجميل",
    label: "مراكز التجميل",
  },
  {
    src: "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/60b5e18d309c7c5aec70f43c19cc9a88_generated_image.png",
    alt: "استقبال عيادة يستخدم النظام",
    label: "فريق الاستقبال",
  },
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

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {gallery.map((g, i) => (
            <Reveal key={g.label} delay={i * 90}>
              <div className="group relative overflow-hidden rounded-[24px] border border-border shadow-[0_24px_50px_-32px_rgba(74,29,122,0.5)]">
                <Image
                  src={g.src}
                  alt={g.alt}
                  className="h-56 w-full transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-5 pb-4 pt-10">
                  <span className="text-[12px] font-bold text-white">{g.label}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={f.title} delay={(i % 3) * 90}>
                <div className="card-lux card-lift group h-full p-7">
                  <span className="icon-orb h-12 w-12 transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-heading text-[17px] font-bold leading-7">{f.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-7 text-muted-foreground">{f.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}