export const HERO_SECTION = {
  key: "levantalo",
  title: "الصورة الرئيسية",
  fields: [
    { k: "title", l: "عنوان الصفحة" },
    { k: "subtitle", l: "السطر التعريفي" },
    { k: "banner", l: "خلفية البانر", type: "media" },
    { k: "arch", l: "الصورة الرئيسية (القوس)", type: "media" },
  ],
};

export const OFFERS_SECTION = {
  key: "levantalo_offers",
  title: "العروض",
  list: [
    { k: "title", l: "العنوان بالعربي" },
    { k: "titleEn", l: "العنوان بالإنجليزي" },
    { k: "body", l: "الوصف بالعربي", type: "area" },
    { k: "bodyEn", l: "الوصف بالإنجليزي", type: "area" },
    { k: "image", l: "صورة أو فيديو العرض", type: "media" },
  ],
};

export const DOCTORS_SECTION = {
  key: "levantalo_doctors",
  title: "الأطباء",
  list: [
    { k: "name", l: "الاسم بالعربي" },
    { k: "nameEn", l: "الاسم بالإنجليزي" },
    { k: "role", l: "التخصص بالعربي" },
    { k: "roleEn", l: "التخصص بالإنجليزي" },
    { k: "image", l: "صورة أو فيديو الطبيب", type: "media" },
  ],
};

export const DEVICES_SECTION = {
  key: "levantalo_devices",
  title: "الأجهزة",
  list: [
    { k: "name", l: "اسم الجهاز بالعربي" },
    { k: "nameEn", l: "اسم الجهاز بالإنجليزي" },
    { k: "benefits", l: "الفوائد بالعربي (سطر لكل فائدة)", type: "lines" },
    { k: "benefitsEn", l: "الفوائد بالإنجليزي (سطر لكل فائدة)", type: "lines" },
    { k: "image", l: "صورة أو فيديو الجهاز", type: "media" },
  ],
};

export const RESULTS_SECTION = {
  key: "levantalo_results",
  title: "قبل وبعد",
  list: [
    { k: "label", l: "العنوان بالعربي" },
    { k: "labelEn", l: "العنوان بالإنجليزي" },
    {
      k: "category",
      l: "التصنيف",
      type: "select",
      options: [
        { v: "skin", l: "بشرة" },
        { v: "laser", l: "ليزر" },
        { v: "dental", l: "أسنان" },
      ],
    },
    { k: "before", l: "صورة أو فيديو قبل", type: "media" },
    { k: "after", l: "صورة أو فيديو بعد", type: "media" },
  ],
};

export const VISITORS_SECTION = {
  key: "levantalo_visitors",
  title: "المشاهير والضيوف",
  list: [
    { k: "name", l: "الاسم والصفة" },
    { k: "nameEn", l: "الاسم بالإنجليزي" },
    { k: "image", l: "صورة أو فيديو الضيف", type: "media" },
  ],
};

export const REVIEWS_SECTION = {
  key: "levantalo_reviews",
  title: "آراء العملاء",
  list: [
    { k: "name", l: "اسم العميل" },
    { k: "text", l: "الرأي بالعربي", type: "area" },
    { k: "textEn", l: "الرأي بالإنجليزي", type: "area" },
  ],
};