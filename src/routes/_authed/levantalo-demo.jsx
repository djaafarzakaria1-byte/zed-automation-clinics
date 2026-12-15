import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Loader2 } from "lucide-react";
import Shell from "@/components/dashboard/Shell";
import SectionEditor from "@/components/admin/SectionEditor";
import { LEVANTALO_SECTION } from "@/components/admin/levantaloSection";
import { loadLevantalo } from "@/lib/levantaloContent";

export const Route = createFileRoute("/_authed/levantalo-demo")({
  head: () => ({
    meta: [
      { title: "بانر ليفنتالو — Zednova" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LevantaloAdmin,
});

function LevantaloAdmin() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    loadLevantalo().then(setContent);
  }, []);

  return (
    <Shell active="settings">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight md:text-[28px]">
            بانر صفحة ليفنتالو
          </h1>
          <p className="mt-1.5 text-[12.5px] text-muted-foreground">
            عدّل صورة البانر والقوس وعنوان الصفحة، والتغيير يظهر على صفحة الديمو بعد الحفظ مباشرة.
          </p>
        </div>
        <Link
          to="/demo/levantalo"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-[12px] font-bold text-foreground transition hover:border-primary/30 hover:text-primary"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          عرض الصفحة
        </Link>
      </div>

      {!content ? (
        <div className="card-lux mt-6 flex items-center justify-center gap-3 p-16 text-[13px] text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          جاري تحميل المحتوى…
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <SectionEditor
            config={LEVANTALO_SECTION}
            initial={content}
            onSaved={() => loadLevantalo().then(setContent)}
          />
          <div className="card-lux grid gap-4 p-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[11.5px] font-semibold text-muted-foreground">معاينة البانر</p>
              <img src={content.banner} alt="بانر" className="h-40 w-full rounded-xl object-cover" />
            </div>
            <div>
              <p className="mb-2 text-[11.5px] font-semibold text-muted-foreground">معاينة صورة القوس</p>
              <img src={content.arch} alt="قوس" className="h-40 w-full rounded-xl object-cover" />
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}