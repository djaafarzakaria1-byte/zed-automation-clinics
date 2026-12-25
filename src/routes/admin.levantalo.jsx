import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ExternalLink, Loader2, LogOut } from "lucide-react";
import LevantaloGate from "@/components/admin/levantalo/LevantaloGate";
import BookingsPanel from "@/components/admin/levantalo/BookingsPanel";
import WhatsAppSimulator from "@/components/whatsapp/WhatsAppSimulator";
import ClinicMessages from "@/components/admin/levantalo/ClinicMessages";
import LevantaloEditor from "@/components/admin/levantalo/LevantaloEditor";
import {
  BRAND_SECTION,
  DEVICES_SECTION,
  DOCTORS_SECTION,
  FAQ_SECTION,
  HERO_SECTION,
  OFFERS_SECTION,
  RESULTS_SECTION,
  REVIEWS_SECTION,
  VISITORS_SECTION,
  WHY_SECTION,
} from "@/components/admin/levantalo/sections";
import { loadBrand, loadLevantalo, loadList } from "@/lib/levantaloContent";
import { isLevantaloUnlocked, lockLevantalo } from "@/lib/levantaloAuth";
import { DEFAULT_REVIEWS, DEFAULT_VISITORS, DEVICES, DOCTORS, FAQ, OFFERS, RESULTS, WHY, GOLD } from "@/lib/levantaloData";

export const Route = createFileRoute("/admin/levantalo")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "لوحة إدارة العيادة" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LevantaloAdminPage,
});

const TABS = [
  { id: "bookings", label: "الحجوزات" },
  { id: "agent", label: "وكيل واتساب" },
  { id: "messages", label: "رسائل واتساب" },
  { id: "content", label: "محتوى الصفحة" },
];

const CONTENT_SECTIONS = [
  { config: BRAND_SECTION, label: "بيانات العيادة" },
  { config: HERO_SECTION, label: "الصورة الرئيسية" },
  { config: OFFERS_SECTION, label: "العروض" },
  { config: DOCTORS_SECTION, label: "الأطباء" },
  { config: DEVICES_SECTION, label: "الأجهزة" },
  { config: RESULTS_SECTION, label: "قبل وبعد" },
  { config: VISITORS_SECTION, label: "المشاهير والضيوف" },
  { config: REVIEWS_SECTION, label: "آراء العملاء" },
  { config: WHY_SECTION, label: "لماذا العيادة" },
  { config: FAQ_SECTION, label: "الأسئلة الشائعة" },
];

function LevantaloAdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("bookings");
  const [sectionKey, setSectionKey] = useState(BRAND_SECTION.key);
  const navigate = useNavigate();

  useEffect(() => {
    setUnlocked(isLevantaloUnlocked());
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    let alive = true;
    Promise.all([
      loadLevantalo(),
      loadBrand(),
      loadList("levantalo_offers", OFFERS),
      loadList("levantalo_doctors", DOCTORS),
      loadList("levantalo_devices", DEVICES),
      loadList("levantalo_results", RESULTS),
      loadList("levantalo_visitors", DEFAULT_VISITORS),
      loadList("levantalo_reviews", DEFAULT_REVIEWS),
      loadList("levantalo_why", WHY),
      loadList("levantalo_faq", FAQ),
    ]).then(([hero, brand, offers, doctors, devices, results, visitors, reviews, why, faq]) => {
      if (alive) setData({ hero, brand, offers, doctors, devices, results, visitors, reviews, why, faq });
    });
    return () => {
      alive = false;
    };
  }, [unlocked]);

  if (!unlocked) return <LevantaloGate onUnlocked={() => setUnlocked(true)} />;

  const initialFor = (key) =>
    ({
      levantalo: data.hero,
      levantalo_brand: data.brand,
      levantalo_offers: data.offers,
      levantalo_doctors: data.doctors,
      levantalo_devices: data.devices,
      levantalo_results: data.results,
      levantalo_visitors: data.visitors,
      levantalo_reviews: data.reviews,
      levantalo_why: data.why,
      levantalo_faq: data.faq,
    })[key];

  const selected = CONTENT_SECTIONS.find((s) => s.config.key === sectionKey) || CONTENT_SECTIONS[0];

  return (
    <div dir="rtl" className="min-h-screen font-body" style={{ backgroundColor: GOLD.cream, color: GOLD.ink }}>
      <header className="border-b" style={{ borderColor: `${GOLD.gold}55`, backgroundColor: GOLD.mochaDeep }}>
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <span className="font-heading text-[18px] font-extrabold" style={{ color: GOLD.goldLight }}>
            {data?.brand?.nameAr || "لوحة إدارة العيادة"}
          </span>
          <div className="flex items-center gap-2">
            <Link
              to="/demo/levantalo"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12px] font-bold transition hover:bg-white/10"
              style={{ borderColor: `${GOLD.goldLight}66`, color: GOLD.onDark }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              عرض الصفحة
            </Link>
            <button
              type="button"
              onClick={() => {
                lockLevantalo();
                setUnlocked(false);
                navigate({ to: "/demo/levantalo" });
              }}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold"
              style={{ backgroundColor: GOLD.gold, color: "#FFFFFF" }}
            >
              <LogOut className="h-3.5 w-3.5" />
              خروج
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-5 py-8">
        <div className="flex flex-wrap gap-2">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="rounded-full border px-4 py-2 text-[12px] font-bold transition"
                style={{
                  borderColor: active ? GOLD.gold : GOLD.line,
                  backgroundColor: active ? GOLD.gold : "#FFFFFF",
                  color: active ? "#FFFFFF" : GOLD.goldDeep,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 space-y-5">
          {tab === "bookings" && <BookingsPanel />}
          {tab === "agent" && <WhatsAppSimulator mode="admin" />}
          {tab === "messages" && <ClinicMessages />}

          {tab === "content" && (
            <>
              {!data ? (
                <div
                  className="flex items-center justify-center gap-3 rounded-[24px] border bg-white p-16 text-[13px]"
                  style={{ borderColor: GOLD.line, color: GOLD.muted }}
                >
                  <Loader2 className="h-4 w-4 animate-spin" style={{ color: GOLD.gold }} />
                  جاري تحميل المحتوى…
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap gap-2">
                    {CONTENT_SECTIONS.map((item) => {
                      const active = sectionKey === item.config.key;
                      return (
                        <button
                          key={item.config.key}
                          type="button"
                          onClick={() => setSectionKey(item.config.key)}
                          className="rounded-full border px-3.5 py-1.5 text-[11.5px] font-bold transition"
                          style={{
                            borderColor: active ? GOLD.goldDeep : GOLD.line,
                            backgroundColor: active ? `${GOLD.gold}1f` : "#FFFFFF",
                            color: GOLD.goldDeep,
                          }}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <LevantaloEditor
                    key={selected.config.key}
                    config={selected.config}
                    initial={initialFor(selected.config.key)}
                  />
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}