export type CustomField = {
  id: string;
  label: string;
  value: string;
};

export type Trip = {
  id: number;
  title: string;
  route: string;
  duration: string;
  price: number;
  tag: string;
  summary: string;
  customFields?: CustomField[];
};

export type SiteSettings = {
  eyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  defaultFromCity: string;
  footerText: string;
  tags: string[];
};

export type ElgoData = {
  settings: SiteSettings;
  trips: Trip[];
};

const STORAGE_KEY = "elgo_cms_data_v1";

export const DEFAULT_ELGO_DATA: ElgoData = {
  settings: {
    eyebrow: "Seyahetini sade ve aydin planla",
    heroTitleLine1: "Hara gedirik,",
    heroTitleLine2: "budcen ne qederdir?",
    heroSubtitle:
      "ElGo ile marsrutlari, muddeti ve texmini budceni bir ekranda muqayise et.",
    defaultFromCity: "Baki",
    footerText: "ElGo Seyahet Prototipi • Bu gecelik hazirlanan ilk versiya",
    tags: ["Hamisi", "Serfeli", "Heftesonu"],
  },
  trips: [
    {
      id: 1,
      title: "Baki - Istanbul Qisa Gecis",
      route: "Baki -> Istanbul",
      duration: "3 gun / 2 gece",
      price: 340,
      tag: "Serfeli",
      summary:
        "Merkezi yerlesme, piyada marsrut ve uygun ucus secimleri ile qisa seher gezintisi.",
      customFields: [],
    },
    {
      id: 2,
      title: "Seki ve Qebele Heftesonu",
      route: "Baki -> Seki - Qebele",
      duration: "2 gun / 1 gece",
      price: 110,
      tag: "Heftesonu",
      summary:
        "Yerli metbex, dag menzeresi ve az xercli avtomobil marsrutu ile rahat istirahet.",
      customFields: [],
    },
    {
      id: 3,
      title: "Baki - Tbilisi Seher Turu",
      route: "Baki -> Tbilisi",
      duration: "3 gun / 2 gece",
      price: 215,
      tag: "Serfeli",
      summary:
        "Kone yol, qedim mehelleler ve budceye uygun qonaq evleri ile praktik plan.",
      customFields: [],
    },
    {
      id: 4,
      title: "Quba ve Xinaliq Dag Xetti",
      route: "Baki -> Quba - Xinaliq",
      duration: "2 gun / 1 gece",
      price: 95,
      tag: "Heftesonu",
      summary:
        "Tekrarlanan sade marsrut, tebiet goruntuleri ve minimal budce ile hefesli cixis.",
      customFields: [],
    },
  ],
};

export function loadElgoData(): ElgoData {
  if (typeof window === "undefined") return DEFAULT_ELGO_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_ELGO_DATA;
    const parsed = JSON.parse(raw) as Partial<ElgoData>;
    return {
      settings: {
        ...DEFAULT_ELGO_DATA.settings,
        ...(parsed.settings || {}),
        tags:
          parsed.settings?.tags && parsed.settings.tags.length > 0
            ? parsed.settings.tags
            : DEFAULT_ELGO_DATA.settings.tags,
      },
      trips:
        Array.isArray(parsed.trips) && parsed.trips.length > 0
          ? parsed.trips
          : DEFAULT_ELGO_DATA.trips,
    };
  } catch {
    return DEFAULT_ELGO_DATA;
  }
}

export function saveElgoData(data: ElgoData): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetElgoData(): ElgoData {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_ELGO_DATA;
}