import {
  BellRing,
  CalendarCheck2,
  GraduationCap,
  MessageCircle,
  Repeat2,
  Users,
} from "lucide-react";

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
    <section id="features" className="bg-secondary/60 py-20 md:py-28">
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="card-soft group p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(91,44,138,0.45)]"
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