"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_ELGO_DATA,
  ElgoData,
  loadElgoData,
} from "../lib/elgo-store";
import FloatingFlagBar, { LangCode } from "../components/FloatingFlagBar";

export default function HomePage() {
  const [data, setData] = useState<ElgoData>(DEFAULT_ELGO_DATA);
  const [fromCity, setFromCity] = useState(
    DEFAULT_ELGO_DATA.settings.defaultFromCity
  );
  const [toCity, setToCity] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [selectedTag, setSelectedTag] = useState("Hamisi");
  const [lang, setLang] = useState<LangCode>("AZ");

  useEffect(() => {
    const saved = document.cookie
      .split("; ")
      .find((r) => r.startsWith("elgotrip_lang="))
      ?.split("=")[1] as LangCode | undefined;

    if (saved && ["AZ", "RU", "EN", "TR", "AR"].includes(saved)) {
      setLang(saved);
    }
  }, []);

  const handleSelectLang = (nextLang: LangCode) => {
    setLang(nextLang);
    document.cookie = `elgotrip_lang=${nextLang}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
  };
 const UI_TEXT: Record<
  LangCode,
  {
    eyebrow: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroSubtitle: string;
    maintenanceBadge: string;
    fromCityLabel: string;
    toCityLabel: string;
    departureDateLabel: string;
    returnDateLabel: string;
    routeAndDateLabel: string;
    viewTicketsLabel: string;
    carRentalLabel: string;
    findComfortableCarLabel: string;
    selectAffordableCarsLabel: string;
    viewCarRentalLabel: string;
    noPlansFoundLabel: string;
  }
> = {
 AZ: {
    eyebrow: "SƏYAHƏTİNİ SADƏ VƏ AYDIN PLANLA",
    heroTitleLine1: "Hara gedirik,",
    heroTitleLine2: "büdcən nə qədərdir?",
    heroSubtitle: "ElGo ilə marşrutları, müddəti və təxmini büdcəni bir ekranda müqayisə et.",
    maintenanceBadge: "Texniki işlər gedir!",
    fromCityLabel: "Haradan",
    toCityLabel: "Haraya",
    departureDateLabel: "Gediş tarixi",
    returnDateLabel: "Qayıdış tarixi",
    routeAndDateLabel: "Marşrutu və tarixləri seçin",
    viewTicketsLabel: "Biletlərə bax",
    carRentalLabel: "Avtomobil icarəsi",
    findComfortableCarLabel: "Rahat avtomobil tapın",
    selectAffordableCarsLabel: "Sərfəli variantları seçin",
    viewCarRentalLabel: "Avtomobil icarəsinə bax",
    noPlansFoundLabel: "Uyğun səyahət planı tapılmadı",
  },
  RU: {
    eyebrow: "Умный помощник путешествий",
    heroTitleLine1: "Планируйте поездки",
    heroTitleLine2: "быстро и удобно",
    heroSubtitle: data.settings.heroSubtitle,
    maintenanceBadge: "Идут технические работы!",
    fromCityLabel: "Откуда",
    toCityLabel: "Куда",
    departureDateLabel: "Дата выезда",
    returnDateLabel: "Дата возврата",
    routeAndDateLabel: "Выберите маршрут и даты",
    viewTicketsLabel: "Смотреть билеты",
    carRentalLabel: "Аренда авто",
    findComfortableCarLabel: "Найдите комфортный автомобиль",
    selectAffordableCarsLabel: "Выберите выгодные варианты",
    viewCarRentalLabel: "Смотреть аренду авто",
    noPlansFoundLabel: "Подходящие планы поездок не найдены",
  },
  EN: {
    eyebrow: "Smart Travel Assistant",
    heroTitleLine1: "Plan your trips",
    heroTitleLine2: "fast and smart",
    heroSubtitle: data.settings.heroSubtitle,
    maintenanceBadge: "Maintenance in progress!",
    fromCityLabel: "From",
    toCityLabel: "To",
    departureDateLabel: "Departure date",
    returnDateLabel: "Return date",
    routeAndDateLabel: "Select route and dates",
    viewTicketsLabel: "View tickets",
    carRentalLabel: "Car rental",
    findComfortableCarLabel: "Find a comfortable car",
    selectAffordableCarsLabel: "Select affordable options",
    viewCarRentalLabel: "View car rental",
    noPlansFoundLabel: "No matching travel plans found",
  },
  TR: {
    eyebrow: "Akilli Seyahat Asistani",
    heroTitleLine1: "Seyahatlerini planla",
    heroTitleLine2: "hizli ve akillica",
    heroSubtitle: data.settings.heroSubtitle,
    maintenanceBadge: "Teknik calismalar suruyor!",
    fromCityLabel: "Nereden",
    toCityLabel: "Nereye",
    departureDateLabel: "Gidis tarihi",
    returnDateLabel: "Donus tarihi",
    routeAndDateLabel: "Rota ve tarihleri secin",
    viewTicketsLabel: "Biletleri gor",
    carRentalLabel: "Arac kiralama",
    findComfortableCarLabel: "Rahat arac bulun",
    selectAffordableCarsLabel: "Uygun secenekleri secin",
    viewCarRentalLabel: "Arac kiralamayi gor",
    noPlansFoundLabel: "Uygun seyahat plani bulunamadi",
  },
  AR: {
    eyebrow: "مساعد سفر ذكي",
    heroTitleLine1: "خطط لرحلاتك",
    heroTitleLine2: "بسرعة وذكاء",
    heroSubtitle: data.settings.heroSubtitle,
    maintenanceBadge: "أعمال صيانة جارية!",
    fromCityLabel: "من أين",
    toCityLabel: "إلى أين",
    departureDateLabel: "تاريخ المغادرة",
    returnDateLabel: "تاريخ العودة",
    routeAndDateLabel: "اختر المسار والتواريخ",
    viewTicketsLabel: "عرض التذاكر",
    carRentalLabel: "تأجير السيارات",
    findComfortableCarLabel: "اعثر على سيارة مريحة",
    selectAffordableCarsLabel: "اختر خيارات مناسبة",
    viewCarRentalLabel: "عرض تأجير السيارات",
    noPlansFoundLabel: "لم يتم العثور على خطط سفر مناسبة",
  },
};

const t = UI_TEXT[lang];
  useEffect(() => {
    const syncData = () => {
      const loaded = loadElgoData();
      setData(loaded);
      setFromCity((prev) =>
        prev === DEFAULT_ELGO_DATA.settings.defaultFromCity
          ? loaded.settings.defaultFromCity
          : prev
      );
    };

    syncData();
    window.addEventListener("focus", syncData);
    window.addEventListener("storage", syncData);

    return () => {
      window.removeEventListener("focus", syncData);
      window.removeEventListener("storage", syncData);
    };
  }, []);

  const filteredTrips = data.trips.filter((trip) => {
    const matchesTo =
      toCity.trim() === "" ||
      trip.route.toLowerCase().includes(toCity.trim().toLowerCase()) ||
      trip.title.toLowerCase().includes(toCity.trim().toLowerCase());

    const matchesBudget =
      maxBudget.trim() === "" || trip.price <= Number(maxBudget);

    const matchesTag =
      selectedTag === "Hamisi" || trip.tag === selectedTag;

    return matchesTo && matchesBudget && matchesTag;
  });

  return (
    <div
      dir={lang === "AR" ? "rtl" : "ltr"}
      className="min-h-screen bg-[#091224] text-slate-100 font-sans"
    >
      <FloatingFlagBar lang={lang} onSelectLang={handleSelectLang} />

      <header className="border-b border-[#1D3A5F]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black tracking-tight">
              <span className="text-[#4B7BEC]">El</span>
              <span className="text-[#FF6B00]">Go</span>
            </span>
            <span className="rounded-md bg-[#FF6B00]/20 px-2.5 py-1 text-xs font-semibold text-[#FF9A4D] border border-[#FF6B00]/40">
              {t.maintenanceBadge}
            </span>
          </div>

          <a
            href="https://www.instagram.com/elgo.trip/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-sm hover:bg-white/10 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span>@elgo.trip</span>
          </a>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="rounded-3xl border border-[#1D3A6F] bg-gradient-to-br from-[#0F2147] via-[#0B1732] to-[#091224] p-7 sm:p-10 space-y-7 shadow-2xl">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#FF7A1A]">
              {t.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight text-white">
              {t.heroTitleLine1}  
              <br />
              <span className="text-[#FF7A1A]">
                {t.heroTitleLine2}  
              </span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.heroSubtitle}  
            </p>
          </div>

          <div className="space-y-4">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
    <div className="rounded-2xl border border-[#1D3A6F] bg-[#091224] p-3.5">
      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
        {t.fromCityLabel}
      </label>
      <input
        type="text"
        value={fromCity}
        onChange={(e) => setFromCity(e.target.value)}
        placeholder="Məsələn: Bakı"
        className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none"
      />
    </div>

    <div className="rounded-2xl border border-[#1D3A6F] bg-[#091224] p-3.5">
      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
        {t.toCityLabel}
      </label>
      <input
        type="text"
        value={toCity}
        onChange={(e) => setToCity(e.target.value)}
        placeholder="Məsələn: İstanbul"
        className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none"
      />
    </div>

    <div className="rounded-2xl border border-[#1D3A6F] bg-[#091224] p-3.5">
      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
        {t.departureDateLabel}  
      </label>
      <input
        type="date"
        className="w-full bg-transparent text-sm sm:text-base text-white focus:outline-none"
      />
    </div>

    <div className="rounded-2xl border border-[#1D3A6F] bg-[#091224] p-3.5">
      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
        {t.returnDateLabel}
      </label>
      <input
        type="date"
        className="w-full bg-transparent text-sm sm:text-base text-white focus:outline-none"
      />
    </div>
  </div>

  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-[#1D3A6F] bg-[#091224]/90 p-4">
    <p className="text-xs sm:text-sm text-slate-300">
      {t.routeAndDateLabel}
    </p>
    <a
      href="https://www.kiwi.com"
      target="_blank"
      rel="noopener noreferrer sponsored"
      className="inline-flex items-center justify-center rounded-xl bg-[#FF7A1A] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:opacity-95 shrink-0"
    >
      {t.viewTicketsLabel} →
    </a>
  </div>
</div>

          <div className="flex flex-wrap items-center gap-2.5">
            {data.settings.tags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#FF6B00] text-white shadow-md"
                      : "border border-[#1D3A6F] bg-[#0E1B36] text-slate-200 hover:bg-[#132548]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </section>
<section className="rounded-2xl border border-[#1D3A6F] bg-[#091224]/90 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
  <div className="space-y-1">
    <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7A1A]">
      {t.carRentalLabel}
    </p>
    <h3 className="text-lg sm:text-xl font-bold text-white">
      {t.findComfortableCarLabel}
    </h3>
    <p className="text-sm text-slate-300">
      {t.selectAffordableCarsLabel}
    </p>
  </div>
  <a
    href="https://localrent.tpm.lv/P7TJeMe2"
    target="_blank"
    rel="noopener noreferrer sponsored"
    className="inline-flex items-center justify-center rounded-xl bg-[#FF7A1A] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95 shrink-0"
  >
    {t.viewCarRentalLabel} →
  </a>
</section>
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Seyahet planlari ({filteredTrips.length})
            </h2>
          </div>

          {filteredTrips.length === 0 ? (
            <div className="rounded-2xl border border-[#1D3A6F] bg-[#0E1B36]/70 p-8 text-center text-slate-300">
              {t.noPlansFoundLabel}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrips.map((trip) => (
                <article
                  key={trip.id}
                  className="rounded-2xl border border-[#1D3A6F] bg-[#0E1B36]/85 p-6 flex flex-col justify-between space-y-5 hover:border-[#FF6B00]/70 transition"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#132548] border border-[#1D3A6F] px-2.5 py-1 text-xs font-bold text-[#FF7A1A]">
                        {trip.tag}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {trip.duration}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {trip.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#4B7BEC]">
                      {trip.route}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {trip.summary}
                    </p>

                    {trip.customFields && trip.customFields.length > 0 && (
                      <div className="pt-2 space-y-1 border-t border-[#1D3A6F]/60">
                        {trip.customFields.map((field) => (
                          <div
                            key={field.id}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="text-slate-400">
                              {field.label}:
                            </span>
                            <span className="font-semibold text-slate-200">
                              {field.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#1D3A6F]/60 flex items-center justify-between">
                    <span className="text-xs text-slate-400">Texmini budce</span>
                    <span className="text-lg font-black text-[#FF7A1A]">
                      ${trip.price}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
</main>
    </div>
  );
}