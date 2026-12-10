import {
  BellRing,
  CalendarCheck2,
  GraduationCap,
  MessageCircle,
  Repeat2,
  Users,
} from "lucide-react";
import { Image } from "@/components/ui/image";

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

const features = [
  {
    icon: MessageCircle,
    title: "رد تلقائي 24/7 بالعربي السعودي",
    body: "مريضك يكتب بالليل أو في الإجازة، والرد يوصله فوراً بنفس لغة عيادتك وأسلوبها.",
  },
  {
    icon: CalendarCheck2,
    title: "حجز تلقائي للمواعيد",
    body: "المريض يختار الخدمة والوقت المتاح، والموعد ينحجز في التقويم بدون تدخل من الاستقبال.",
  },
  {
    icon: BellRing,
    title: "تذكيرات تقلل الغياب",
    body: "تذكير قبل الموعد بيوم وقبلها بساعتين، فيقل الغياب ويرجع لك الإيراد الضايع.",
  },
  {
    icon: Repeat2,
    title: "متابعة تلقائية بعد الزيارة",
    body: "رسالة متابعة بعد الزيارة، وعرض للزيارة القادمة، ومريضك يرجع بدون ما تطلبه.",
  },
  {
    icon: Users,
    title: "CRM لكل عميل",
    body: "كل عميل ومحادثته وحالته في لوحة واحدة، وتعرف مين جديد ومين رد ومين دفع.",
  },
  {
    icon: GraduationCap,
    title: "تدريب فريقك",
    body: "ندرّب فريق الاستقبال على النظام خطوة بخطوة، وتستلمون كل شي شغّال وجاهز.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-background py-20 md:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">المميزات</span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-[40px]">
            كل شي يحتاجه استقبال عيادتك… تلقائي
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-muted-foreground">
            نظام واحد يجمع الردود والحجوزات والتذكيرات والمتابعة، بدل ما يضيع المريض بين الواتساب والاتصالات.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {gallery.map((g) => (
            <div key={g.label} className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_12px_30px_-20px_rgba(74,29,122,0.4)]">
              <Image src={g.src} alt={g.alt} className="h-52 w-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8">
                <span className="text-[12px] font-bold text-white">{g.label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="card-soft group p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(74,29,122,0.45)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/[0.08] text-primary transition group-hover:bg-primary group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-heading text-[17px] font-bold leading-7">{title}</h3>
              <p className="mt-2 text-[13.5px] leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}