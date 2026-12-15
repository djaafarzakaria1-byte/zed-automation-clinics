export const GOLD = {
  bg: "#FDF6F1",
  soft: "#F9EAE0",
  softDeep: "#F3DCCE",
  gold: "#B8912E",
  goldDeep: "#8C6A1F",
  goldLight: "#E9D6A6",
  ink: "#3B2A22",
  muted: "#7A6558",
  line: "#EBD5C4",
};

const FILE = "https://base44.app/api/apps/6b1a7ada45ae183924f9c1b8/files/mp/public/6b1a7ada45ae183924f9c1b8/";
const GEN = "https://media.base44.com/images/public/6b1a7ada45ae183924f9c1b8/";

export const DEVICES = [
  {
    name: "بلازما PRF",
    image: `${FILE}51b21075206da95e6417c01ffca4874b_prf.png`,
    benefits: [
      "تركيز أعلى من الصفائح الدموية وعوامل النمو.",
      "يحتوي على الفيرين لإطلاق تدريجي لعوامل النمو.",
      "يعزز تجدد البشرة وإصلاح الأنسجة (الندبات - الآثار).",
      "يحسن مرونة الجلد.",
    ],
  },
  {
    name: "جهاز ليزر سبلندر X",
    image: `${GEN}95761b1ffdf5858de21956fbf0bf9db2_generated_image.png`,
    benefits: [
      "إزالة الشعر لجميع أنواع البشرة.",
      "جلسات أسرع مع راحة أكبر.",
      "تبريد متطور لتقليل الإحساس بالألم.",
      "نتائج فعالة مع تقليل نمو الشعر تدريجيا.",
      "مناسب للمناطق الصغيرة والكبيرة.",
      "وجود خاصية الذكاء الاصطناعي للقياس.",
      "لا يحتاج إلى رتوش.",
    ],
  },
  {
    name: "جهاز ليزر الفراكشنال",
    image: `${FILE}12873cad5c12500d238e64ece823c1be_fractional.png`,
    benefits: [
      "إجراء تجميلي غير جراحي.",
      "يعمل على زيادة إنتاج الكولاجين والإيلاستين.",
      "يخفف الخطوط الدقيقة والتجاعيد الناتجة عن التقدم في العمر.",
    ],
  },
  {
    name: "جهاز ليزر جينتل بروماكس",
    image: `${FILE}3ce25bbcbd6575978b15018e46afc5d2_gentlepro.png`,
    benefits: [
      "إزالة الشعر ووقف نموه.",
      "إزالة البقع والتصبغات من سطح الجلد.",
      "معالجة آثار حروق الشمس بالبشرة.",
      "إزالة آثار النمش.",
    ],
  },
  {
    name: "جهاز ليزر سبيكترا",
    image: `${FILE}cc6fee893e4cfa64aa4a667f75754cd2_spectra.png`,
    benefits: [
      "إعادة النضارة للبشرة.",
      "تصغير حجم المسام المفتوح.",
      "تشقير الشعر الناعم \"الوبر\".",
      "علاج التصبغات والكلف.",
      "إزالة التاتو.",
    ],
  },
  {
    name: "جهاز ليزر الدويتو ايفو",
    image: `${FILE}ea19e0e24e1a2510cdabef02aaf3f24f_duetto.png`,
    benefits: [
      "مناسب لجميع أنواع البشرة.",
      "يحتوي على نظام تبريد لتخفيف الآلام.",
      "علاج ندبات حب الشباب.",
      "علاج تصبغات البشرة.",
    ],
  },
  {
    name: "تقنية هيدرافيشل",
    image: `${FILE}5257d767f13d130f91c1862654576fcf_hydrafacial.png`,
    benefits: [
      "صالحة لجميع أنواع البشرة حتى الحساسة.",
      "غير مؤلمة ولا وجود لها آثار جانبية خطيرة.",
      "تستغرق وقت قليل جدا من 45 دقيقة إلى الساعة.",
    ],
  },
  {
    name: "جهاز بوتينزا",
    image: `${FILE}db4160a15cce956e77b4502c8ccdd7e7_potenza.png`,
    benefits: ["تحفيز إعادة بناء الكولاجين.", "الحد من آثار تصبغات البشرة.", "شد الجلد."],
  },
  {
    name: "تقنية سكارليت",
    image: `${FILE}6fb0e45d63e4f8852e22b7af68c49c38_scarlet.png`,
    benefits: [
      "تجديد الكولاجين مما يؤدي إلى نضارة البشرة.",
      "معالجة ندبات حب الشباب.",
      "تخفيف التجاعيد والخطوط الدقيقة.",
      "علاج الترهلات وشد البشرة.",
    ],
  },
];

export const OFFERS = [
  { title: "عروض الليزر", body: "باقات إزالة الشعر وأجهزة الليزر الحديثة." },
  { title: "عروض البشرة", body: "تنظيف البشرة، النضارة، وعلاجات التصبغات." },
  { title: "عروض الأسنان", body: "تنظيف، تجميل، وتقويم مع فريق الأسنان." },
];

export const DOCTORS = [
  {
    name: "د. نسمة صابر",
    role: "نائب الجلدية",
    image: `${FILE}5815f2ee156741ec0386cbc1bf9447cd_nesma.png`,
  },
  {
    name: "أ. أماني وريدي",
    role: "أخصائية البشرة",
    image: `${FILE}51d6e80c3cf59abd19bdcb151f6a809c_amani.png`,
  },
  {
    name: "د. شادي البابا",
    role: "طبيب أسنان عام",
    image: `${FILE}f4f3cbb582e4946457882b7e3819b817_shadi.png`,
  },
  {
    name: "د. شادن الزعبي",
    role: "طبيبة تجميل الأسنان",
    image: `${FILE}f40699b25cfab83593bb596a2cffdf19_shaden.png`,
  },
  {
    name: "د. رهام الهلالي",
    role: "طبيبة تجميل الأسنان",
    image: `${FILE}a985523894ba0eaf8207f22056cf9d8f_riham.png`,
  },
];

export const RESULTS = [
  {
    label: "نضارة البشرة",
    before: `${GEN}115c7134cfb3a2e288911eead0cce0a3_generated_image.png`,
    after: `${GEN}37f47479f8cbe8d335d00aee73b38b57_generated_image.png`,
  },
  {
    label: "تجميل الأسنان",
    before: `${GEN}6ba80ac5328e3e74abf0a2545af20ea1_generated_image.png`,
    after: `${GEN}7bf6fd371f0827fb758d47de16abfc76_generated_image.png`,
  },
  {
    label: "علاج الآثار",
    before: `${GEN}d2e11367e5f8e6f1ebdaa56838e4f30c_generated_image.png`,
    after: `${GEN}e50c397a91b372ec2c491f07f056769f_generated_image.png`,
  },
];

export const GALLERY = [
  `${FILE}acd1c60a85d28307dded9edcd137149d_reem.png`,
  `${FILE}be1b6dece9408f622ed807a0a96e3ff2_prince.png`,
  `${GEN}21da7c60a0938935e9fdc420666d6913_generated_image.png`,
  `${GEN}37f47479f8cbe8d335d00aee73b38b57_generated_image.png`,
  `${GEN}2ce9a5dd391fc84cb06a3a07055bc606_generated_image.png`,
  `${GEN}7bf6fd371f0827fb758d47de16abfc76_generated_image.png`,
];

export const SPECIALTIES = [
  "جلدية",
  "ليزر",
  "بشرة",
  "تجميل",
  "أسنان",
  "بلازما PRF",
  "هيدرافيشل",
  "سكارليت",
  "بوتينزا",
  "سبيكترا",
];