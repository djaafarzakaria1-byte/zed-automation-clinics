// Seed templates (server only). The Levantalo demo content lives here only as seed data:
// at runtime every clinic page reads its content from SiteContent rows in the database.
import { CLINICS } from "@/lib/demoClinics";
import {
  DEFAULT_REVIEWS,
  DEFAULT_VISITORS,
  DEVICES,
  DOCTORS,
  FAQ,
  OFFERS,
  RESULTS,
  WHY,
} from "@/lib/levantaloData";

const GEN = "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/";

export const SECTION_KEYS = [
  "brand",
  "hero",
  "offers",
  "doctors",
  "devices",
  "results",
  "visitors",
  "reviews",
  "why",
  "faq",
];

export function emptySections() {
  return SECTION_KEYS.map((section_key) => ({
    section_key,
    locale: "ar",
    content_json: section_key === "brand" || section_key === "hero" ? {} : { items: [] },
  }));
}

export function levantalSeedSections() {
  const brand = {
    ...CLINICS.levantalo,
    eyebrow: "LEVANTALO",
    badgeAr: "مجمع أوركيد سنتر · الصحافة",
    badgeEn: "Orchid Center · Al Sahafah",
  };
  const hero = {
    title: "عيادات ليفنتالو",
    subtitle: "جلدية · ليزر · بشرة · تجميل · أسنان",
    banner: `${GEN}2ce9a5dd391fc84cb06a3a07055bc606_generated_image.png`,
    arch: `${GEN}21da7c60a0938935e9fdc420666d6913_generated_image.png`,
  };
  return [
    { section_key: "brand", content_json: brand },
    { section_key: "hero", content_json: hero },
    { section_key: "offers", content_json: { items: OFFERS } },
    { section_key: "doctors", content_json: { items: DOCTORS } },
    { section_key: "devices", content_json: { items: DEVICES } },
    { section_key: "results", content_json: { items: RESULTS } },
    { section_key: "visitors", content_json: { items: DEFAULT_VISITORS } },
    { section_key: "reviews", content_json: { items: DEFAULT_REVIEWS } },
    { section_key: "why", content_json: { items: WHY } },
    { section_key: "faq", content_json: { items: FAQ } },
  ].map((row) => ({ ...row, locale: "ar" }));
}

// Legacy SiteContent rows used "levantalo_*" keys; map them to the new section keys.
export const LEGACY_KEY_MAP = {
  levantalo: "hero",
  levantalo_brand: "brand",
  levantalo_offers: "offers",
  levantalo_doctors: "doctors",
  levantalo_devices: "devices",
  levantalo_results: "results",
  levantalo_visitors: "visitors",
  levantalo_reviews: "reviews",
  levantalo_why: "why",
  levantalo_faq: "faq",
};

export function normalizeLegacyValue(sectionKey, value) {
  if (!value || typeof value !== "object") return null;
  if (sectionKey === "brand" || sectionKey === "hero") return value;
  if (Array.isArray(value.items)) return { items: value.items };
  if (Array.isArray(value)) return { items: value };
  return value;
}

// Builds the discovery seed for a brand-new clinic (no template text copied).
export function discoverySections({ name, nameEn, logo, phone, whatsapp, address, hours, services, amenities }) {
  const brand = {
    nameAr: name,
    nameEn: nameEn || name,
    eyebrow: (nameEn || name || "").toUpperCase().slice(0, 24),
    logo: logo || "",
    phone: phone || whatsapp || "",
    instagram: "",
    rating: "",
    reviews: "",
    badgeAr: address || "",
    badgeEn: address || "",
    addressAr: address || "",
    addressEn: address || "",
    mapUrl: "",
    mapQuery: `${name} الرياض`,
    hoursAr: hours || [],
    hoursEn: hours || [],
    amenitiesAr: amenities || [],
    amenitiesEn: amenities || [],
    specialtiesAr: services || [],
    specialtiesEn: services || [],
  };
  const hero = {
    title: name,
    subtitle: (services || []).join(" · "),
    banner: logo || "",
    arch: "",
  };
  const base = emptySections();
  return base.map((row) => {
    if (row.section_key === "brand") return { ...row, content_json: brand };
    if (row.section_key === "hero") return { ...row, content_json: hero };
    return row;
  });
}