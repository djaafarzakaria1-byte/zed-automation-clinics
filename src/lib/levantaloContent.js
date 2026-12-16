import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { DEFAULT_REVIEWS, DEFAULT_VISITORS, DEVICES, DOCTORS, OFFERS, RESULTS } from "@/lib/levantaloData";

const GEN = "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/";

export const DEFAULT_LEVANTALO = {
  title: "عيادات ليفنتالو",
  subtitle: "جلدية · ليزر · بشرة · تجميل · أسنان",
  banner: `${GEN}2ce9a5dd391fc84cb06a3a07055bc606_generated_image.png`,
  arch: `${GEN}21da7c60a0938935e9fdc420666d6913_generated_image.png`,
};

export const LEVANTALO_KEY = "levantalo";
export const VISITORS_KEY = "levantalo_visitors";
export const REVIEWS_KEY = "levantalo_reviews";
export const OFFERS_KEY = "levantalo_offers";
export const DOCTORS_KEY = "levantalo_doctors";
export const DEVICES_KEY = "levantalo_devices";
export const RESULTS_KEY = "levantalo_results";

async function rows() {
  const page = await base44.entities.SiteContent.list({ limit: 50 });
  return page.items || page || [];
}

export async function loadLevantalo() {
  try {
    const all = await rows();
    const row = all.find((r) => r.key === LEVANTALO_KEY);
    return row && row.value ? { ...DEFAULT_LEVANTALO, ...row.value } : DEFAULT_LEVANTALO;
  } catch {
    return DEFAULT_LEVANTALO;
  }
}

export async function loadList(key, fallback) {
  try {
    const all = await rows();
    const row = all.find((r) => r.key === key);
    const items = row && row.value ? row.value.items : null;
    return Array.isArray(items) ? items : fallback;
  } catch {
    return fallback;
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

export function useSiteList(key, fallback) {
  const [items, setItems] = useState(fallback);
  useEffect(() => {
    let alive = true;
    loadList(key, fallback).then((list) => {
      if (alive) setItems(list);
    });
    return () => {
      alive = false;
    };
  }, [key]);
  return items;
}

export function useLevantaloVisitors() {
  return useSiteList(VISITORS_KEY, DEFAULT_VISITORS);
}

export function useLevantaloReviews() {
  return useSiteList(REVIEWS_KEY, DEFAULT_REVIEWS);
}

export function useLevantaloOffers() {
  return useSiteList(OFFERS_KEY, OFFERS);
}

export function useLevantaloDoctors() {
  return useSiteList(DOCTORS_KEY, DOCTORS);
}

export function useLevantaloDevices() {
  return useSiteList(DEVICES_KEY, DEVICES);
}

export function useLevantaloResults() {
  return useSiteList(RESULTS_KEY, RESULTS);
}