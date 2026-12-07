export type LangCode = "fa" | "ar" | "en" | "ur";

export const SUPPORTED_LANGS: LangCode[] = ["fa", "ar", "en", "ur"];

export function normalizeLang(raw: unknown): LangCode {
  if (raw === "fa" || raw === "ar" || raw === "en" || raw === "ur") {
    return raw;
  }
  return "fa";
}

export const homeMeta = {
  fa: {
    title: "مهاجر",
    description: "گروه فرهنگی مهاجر — مجموعه پروژه‌های مستقل در حوزه علوم و معارف اسلامی",
    projectsLabel: "پروژه‌ها و ایده‌ها · PROJECTS & IDEAS",
    aboutTooltip: "درباره ما",
    contactTooltip: "تماس با ما",
    langTooltip: "انتخاب زبان",
    ideasCard: {
      badge: "کارخانه ایده‌سازی",
      title: "بانک ایده‌ها",
      desc: "مجموعه‌ای از ایده‌های خام و خلاقانه که در قالب کتابچه‌های راهنما و دسته‌بندی‌های موضوعی تدوین شده‌اند.",
      cta: "ورود به بانک ایده‌ها",
      countSuffix: "ایده ثبت‌شده",
      catSuffix: "دسته‌بندی",
    },
    stats: {
      completed: "پروژه تکمیل شده",
      inProgress: "پروژه در دست ساخت",
      queued: "پروژه در نوبت",
      all: "همه پروژه‌ها",
    },
    aboutModal: {
      title: "گروه فرهنگی مهاجر",
      sub: "معرفی",
      desc: "«مهاجر» مجموعه‌ای فرهنگی و رسانه‌ای است که با بهره‌گیری از ظرفیت‌های فضای دیجیتال، در مسیر تولید و توسعه محتوای فرهنگی، دینی و آموزشی فعالیت می‌کند.",
    },
    contactModal: {
      title: "تماس با ما",
      sub: "راه‌های ارتباطی",
      email: "تماس از طریق ایمیل",
      telegram: "پشتیبانی در تلگرام",
      admin: "ارتباط با مدیریت",
    },
    langGate: {
      badge: "مهاجر",
      title: "انتخاب زبان · اختر اللغة · Select Language · زبان منتخب کریں",
      desc: "لطفاً زبان مورد نظر خود را برای مشاهده سایت انتخاب کنید.",
      subDesc: "يرجى اختيار اللغة المطلوبة · Please choose your language · براہ کرم اپنی زبان منتخب کریں",
    },
  },
  ar: {
    title: "مهاجر",
    description: "مجموعة مهاجر الثقافية — مجموعة مشاريع مستقلة في مجال العلوم والمعارف الإسلامية",
    projectsLabel: "المشاريع والأفكار · PROJECTS & IDEAS",
    aboutTooltip: "عن المجموعة",
    contactTooltip: "تواصل معنا",
    langTooltip: "اختر اللغة",
    ideasCard: {
      badge: "مصنع الأفكار",
      title: "مكتبة الأفكار",
      desc: "مجموعة من الأفكار الإبداعية المدوّنة في كتيّبات إرشادية ومصنّفة حسب المجالات المختلفة.",
      cta: "الدخول إلى مكتبة الأفكار",
      countSuffix: "فكرة مسجلة",
      catSuffix: "تصنيفات",
    },
    stats: {
      completed: "مشاريع مكتملة",
      inProgress: "قيد التطوير",
      queued: "في قائمة الانتظار",
      all: "جميع المشاريع",
    },
    aboutModal: {
      title: "مجموعة مهاجر الثقافية",
      sub: "تعريف",
      desc: "«مهاجر» مجموعة ثقافية وإعلامية تعمل بالاستفادة من إمكانات الفضاء الرقمي في مسار إنتاج وتطوير المحتوى الثقافي والديني والتعليمي.",
    },
    contactModal: {
      title: "تواصل معنا",
      sub: "قنوات التواصل",
      email: "التواصل عبر البريد الإلكتروني",
      telegram: "الدعم عبر تيليجرام",
      admin: "التواصل مع الإدارة",
    },
    langGate: {
      badge: "مهاجر",
      title: "انتخاب زبان · اختر اللغة · Select Language · زبان منتخب کریں",
      desc: "يرجى اختيار اللغة المطلوبة لعرض الموقع.",
      subDesc: "لطفاً زبان را انتخاب کنید · Please choose your language · براہ کرم اپنی زبان منتخب کریں",
    },
  },
  en: {
    title: "Mohajer",
    description: "Mohajer Cultural Group — Independent projects in Islamic knowledge and culture",
    projectsLabel: "PROJECTS & IDEAS",
    aboutTooltip: "About Us",
    contactTooltip: "Contact Us",
    langTooltip: "Select Language",
    ideasCard: {
      badge: "Idea Studio",
      title: "Ideas Bank",
      desc: "A curated collection of creative concepts organized into guides and thematic categories.",
      cta: "Explore Ideas Bank",
      countSuffix: "ideas logged",
      catSuffix: "categories",
    },
    stats: {
      completed: "Completed",
      inProgress: "In Progress",
      queued: "Queued",
      all: "All Projects",
    },
    aboutModal: {
      title: "Mohajer Cultural Group",
      sub: "About",
      desc: "Mohajer is a cultural and media initiative leveraging digital platforms to create and develop cultural, religious, and educational content.",
    },
    contactModal: {
      title: "Contact Us",
      sub: "Get in Touch",
      email: "Contact via Email",
      telegram: "Telegram Support",
      admin: "Contact Administration",
    },
    langGate: {
      badge: "Mohajer",
      title: "انتخاب زبان · اختر اللغة · Select Language · زبان منتخب کریں",
      desc: "Please select your preferred language to view the website.",
      subDesc: "لطفاً زبان را انتخاب کنید · يرجى اختيار اللغة · براہ کرم اپنی زبان منتخب کریں",
    },
  },
  ur: {
    title: "مہاجر",
    description: "مہاجر ثقافتی گروپ — اسلامی علوم و معارف کے شعبے میں آزاد منصوبے",
    projectsLabel: "منصوبے اور خیالات · PROJECTS & IDEAS",
    aboutTooltip: "ہمارے بارے میں",
    contactTooltip: "رابطہ کریں",
    langTooltip: "زبان منتخب کریں",
    ideasCard: {
      badge: "آئیڈیا اسٹوڈیو",
      title: "خیالات کا بینک",
      desc: "ایسے تخلیقی خیالات کا مجموعہ جو رہنما کتابچوں اور موضوعاتی زمروں میں مرتب کیے گئے ہیں۔",
      cta: "خیالات کے بینک میں جائیں",
      countSuffix: "خیالات درج",
      catSuffix: "زمرے",
    },
    stats: {
      completed: "مکمل منصوبے",
      inProgress: "زیر تکمیل",
      queued: "قطار میں شامل",
      all: "تمام منصوبے",
    },
    aboutModal: {
      title: "مہاجر ثقافتی گروپ",
      sub: "تعارف",
      desc: "«مہاجر» ایک ثقافتی اور میڈیا مجموعہ ہے جو ڈیجیٹل وسائل سے فائدہ اٹھاتے ہوئے ثقافتی، دینی اور تعلیمی مواد کی تیاری و ترقی میں سرگرم ہے۔",
    },
    contactModal: {
      title: "رابطہ کریں",
      sub: "رابطے کے ذرائع",
      email: "ای میل کے ذریعے رابطہ",
      telegram: "ٹیلیگرام سپورٹ",
      admin: "انتظامیہ سے رابطہ",
    },
    langGate: {
      badge: "مہاجر",
      title: "انتخاب زبان · اختر اللغة · Select Language · زبان منتخب کریں",
      desc: "ویب سائٹ دیکھنے کے لیے براہ کرم اپنی مطلوبہ زبان منتخب کریں۔",
      subDesc: "لطفاً زبان را انتخاب کنید · يرجى اختيار اللغة · براہ کرم اپنی زبان منتخب کریں",
    },
  },
} as const;

export const descriptionsAr: Record<string, string> = {};

export function formatMarkdownParagraphs(raw: string): string[] {
  return raw
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n\n+/)
    .filter(Boolean)
    .map((p) =>
      p
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    );
}