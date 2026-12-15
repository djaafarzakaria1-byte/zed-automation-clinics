import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

const GEN = "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/";

export const DEFAULT_LEVANTALO = {
  title: "عيادات ليفنتالو",
  subtitle: "جلدية · ليزر · بشرة · تجميل · أسنان",
  banner: `${GEN}2ce9a5dd391fc84cb06a3a07055bc606_generated_image.png`,
  arch: `${GEN}21da7c60a0938935e9fdc420666d6913_generated_image.png`,
};

export const LEVANTALO_KEY = "levantalo";

export async function loadLevantalo() {
  try {
    const page = await base44.entities.SiteContent.list({ limit: 30 });
    const rows = page.items || page || [];
    const row = rows.find((r) => r.key === LEVANTALO_KEY);
    return row && row.value ? { ...DEFAULT_LEVANTALO, ...row.value } : DEFAULT_LEVANTALO;
  } catch {
    return DEFAULT_LEVANTALO;
  }
}

export function useLevantaloContent() {
  const [content, setContent] = useState(DEFAULT_LEVANTALO);
  useEffect(() => {
    let alive = true;
    loadLevantalo().then((c) => {
      if (alive) setContent(c);
    });
    return () => {
      alive = false;
    };
  }, []);
  return content;
}