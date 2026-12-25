import { createContext, useContext, useMemo } from "react";

// Clinic site content comes from the database (SiteContent rows scoped by clinic_id)
// and is provided by the /c/$clinicSlug route loader. No clinic text lives in the code.
const ClinicCtx = createContext(null);

const EMPTY = { clinic: {}, brand: {}, hero: {}, sections: {} };

export function ClinicProvider({ site, children }) {
  const value = useMemo(() => {
    const clinic = site?.clinic || {};
    const content = site?.content || {};
    const brand = {
      ...(content.brand || {}),
      slug: clinic.slug || content.brand?.slug || "",
      nameAr: content.brand?.nameAr || clinic.name || "",
      nameEn: content.brand?.nameEn || clinic.name_en || clinic.name || "",
      phone: content.brand?.phone || clinic.phone || "",
      whatsapp: clinic.whatsapp_number || content.brand?.phone || clinic.phone || "",
    };
    return { clinic, brand, hero: content.hero || {}, sections: content };
  }, [site]);
  return <ClinicCtx.Provider value={value}>{children}</ClinicCtx.Provider>;
}

export function useClinicSite() {
  return useContext(ClinicCtx) || EMPTY;
}

export function useLevantaloContent() {
  return useClinicSite().hero;
}

export function useLevantaloClinic() {
  return useClinicSite().brand;
}

export function useSiteList(key, fallback = []) {
  const site = useClinicSite();
  const items = site.sections?.[key]?.items;
  return Array.isArray(items) ? items : fallback;
}

export function useLevantaloVisitors() {
  return useSiteList("visitors");
}

export function useLevantaloReviews() {
  return useSiteList("reviews");
}

export function useLevantaloOffers() {
  return useSiteList("offers");
}

export function useLevantaloDoctors() {
  return useSiteList("doctors");
}

export function useLevantaloDevices() {
  return useSiteList("devices");
}

export function useLevantaloResults() {
  return useSiteList("results");
}

export function useLevantaloWhy() {
  return useSiteList("why");
}

export function useLevantaloFaq() {
  return useSiteList("faq");
}