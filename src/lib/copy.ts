export type Lang = "en" | "tr";

export const LANG_KEY = "lang";

/** Browser-side guess: Turkish browser language or an Istanbul time zone -> Turkish, else English. */
export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "tr") return saved;
  } catch {}
  try {
    const langs = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];
    if (langs[0]?.toLowerCase().startsWith("tr")) return "tr";
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Europe/Istanbul")
      return "tr";
  } catch {}
  return "en";
}

const en = {
  meta: {
    title: "Uğur — Senior Developer",
    description:
      "Senior developer building fast, quiet products. Performance, backend APIs and the last ten percent of polish.",
  },
  nav: { about: "About", projects: "Projects", contact: "Contact" },
  hero: {
    headline: (name: string) => `I’m ${name}, a senior developer.`,
    tagline: "Fast interfaces, solid APIs, and the last ten percent of polish.",
    cta: "See my projects",
  },
  projects: { title: "My Projects" },
  about: {
    title: "About",
    lead: {
      before: "I build products that feel ",
      highlight: "fast",
      after:
        " and stay quiet — interfaces that load instantly, APIs that don’t surprise you, and the last ten percent of polish most people skip.",
    },
    principles: [
      {
        title: "Performance is a feature",
        body: "Load budgets, query plans and layout stability get decided early, because users feel speed long before they notice anything else.",
      },
      {
        title: "APIs that age well",
        body: "Clear contracts, predictable errors and versioning that lets the front end and the back end move at different speeds.",
      },
      {
        title: "Built to be maintained",
        body: "Small, shippable steps, boring technology where it counts, and code the next person can pick up without a tour.",
      },
    ],
  },
  contact: {
    title: "Say hello",
    copy: "Copy email",
    copied: "Copied",
  },
  footer: { top: "Back to top" },
};

const tr: typeof en = {
  meta: {
    title: "Uğur — Kıdemli Yazılım Geliştirici",
    description:
      "Hızlı ve sade ürünler geliştiren kıdemli yazılım geliştirici. Performans, arka uç API’leri ve son rötuşlara verilen önem.",
  },
  nav: { about: "Hakkımda", projects: "Projeler", contact: "İletişim" },
  hero: {
    headline: (name: string) =>
      `Ben ${name}, kıdemli bir yazılım geliştiriciyim.`,
    tagline: "Hızlı arayüzler, sağlam API’ler ve son detayına kadar özenli işçilik.",
    cta: "Projelerimi gör",
  },
  projects: { title: "Projelerim" },
  about: {
    title: "Hakkımda",
    lead: {
      before: "",
      highlight: "Hızlı",
      after:
        " hissettiren, gösterişsiz ürünler geliştiriyorum: anında yüklenen arayüzler, beklenmedik davranmayan API’ler ve çoğu kişinin atladığı son rötuşlar.",
    },
    principles: [
      {
        title: "Performans bir özelliktir",
        body: "Yükleme bütçeleri, sorgu planları ve düzen kararlılığı en başta netleştirilir; çünkü kullanıcılar hızı, başka her şeyden önce hisseder.",
      },
      {
        title: "Zamana dayanıklı API’ler",
        body: "Net sözleşmeler, öngörülebilir hata yönetimi ve ön uç ile arka ucun birbirinden bağımsız ilerlemesini sağlayan sürümleme.",
      },
      {
        title: "Sürdürülebilir olması için",
        body: "Küçük ve yayınlanabilir adımlar, kritik noktalarda köklü ve sade teknolojiler, ayrıca bir sonraki geliştiricinin ek açıklama gerektirmeden devralabileceği kod.",
      },
    ],
  },
  contact: {
    title: "Merhaba deyin",
    copy: "E-postayı kopyala",
    copied: "Kopyalandı",
  },
  footer: { top: "Başa dön" },
};

export const dictionary = { en, tr };
