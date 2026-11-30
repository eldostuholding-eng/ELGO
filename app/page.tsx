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
const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);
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
        {/* Haqqımızda bölməsi */}
      <section id="about" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#FF7A1A]">
            Haqqımızda
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Səyahət planlamasını sadə, sürətli və şəffaf edirik
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-white/75 sm:text-base">
            <p>
              <strong className="font-semibold text-white">ElGo</strong> səyahət etmək istəyən hər kəs üçün marşrutları, səfər müddətini və təxmini büdcəni bir ekranda müqayisə etməyə imkan verən müasir rəqəmsal səyahət platformasıdır. Ənənəvi və qarışıq axtarış sistemlərindən fərqli olaraq, məqsədimiz istifadəçini onlarla fərqli səhifə arasında itirmədən ən uyğun istiqamətə və seçimə birbaşa yönləndirməkdir.
            </p>
            <p>
              <strong className="font-semibold text-white">İşimiz nədir?</strong> İstifadəçinin seçdiyi çıxış və təyinat nöqtəsinə, tarixlərə və büdcə gözləntisinə uyğun səyahət planlarını, bilet imkanlarını və avtomobil icarəsi seçimlərini vahid və aydın interfeysdə birləşdiririk.
            </p>
            <p>
              <strong className="font-semibold text-white">Məqsədimiz nədir?</strong> Hər kəs üçün səyahət qərarını vaxt itkisi və stress olmadan vermək, xərcləri əvvəlcədən aydın görmək və texnologiyanın gücü ilə səyahət təcrübəsini daha rahat, etibarlı və əlçatan hala gətirməkdir.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/25 p-4">
              <div className="text-sm font-semibold text-[#FF7A1A]">Aydın müqayisə</div>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                Marşrut, müddət və təxmini xərcləri qarışıqlıq olmadan bir baxışda qiymətləndirin.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/25 p-4">
              <div className="text-sm font-semibold text-[#FF7A1A]">Vaxta qənaət</div>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                Bilet, səyahət planı və avtomobil icarəsi keçidlərinə tək mərkəzdən sürətli çıxış.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/25 p-4">
              <div className="text-sm font-semibold text-[#FF7A1A]">Etibarlı yönləndirmə</div>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                Gizli şərtlər olmadan rəsmi və etibarlı xidmət təminatçılarına birbaşa keçid.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Təklif və iradlar bölməsi */}
      <section id="feedback" className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#FF7A1A]">
                Rəyiniz önəmlidir
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">
                Təklif və iradlar
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                ElGo platformasını daha da təkmilləşdirmək üçün fikirlərinizi, iradlarınızı və ya yeni təkliflərinizi bizimlə bölüşün. Hər bir rəy diqqətlə dəyərləndirilir.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Təşəkkür edirik! Təklif və iradınız qeydə alındı.");
                e.currentTarget.reset();
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Adınız"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[#FF7A1A]"
                />
                <input
                  type="text"
                  placeholder="E-poçt (istəyə bağlı)"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[#FF7A1A]"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Təklif və ya iradınızı bura yazın..."
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[#FF7A1A]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-[#FF7A1A] px-6 py-2.5 text-sm font-semibold text-black transition hover:opacity-90"
              >
                Göndər
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 bg-black/30 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Brend və qısa məlumat */}
            <div>
              <div className="text-xl font-bold tracking-tight text-white">
                El<span className="text-[#FF7A1A]">Go</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Marşrutları, müddəti və təxmini büdcəni bir ekranda müqayisə edərək səyahətini sadə və aydın planla.
              </p>
            </div>

            {/* Bölmələr */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
                Bölmələr
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>
                  <a href="#about" className="transition hover:text-white">
                    Haqqımızda
                  </a>
                </li>
                <li>
                  <a href="#feedback" className="transition hover:text-white">
                    Təklif və iradlar
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("privacy")}
                    className="transition hover:text-white"
                  >
                    Məxfilik siyasəti
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("terms")}
                    className="transition hover:text-white"
                  >
                    İstifadə şərtləri
                  </button>
                </li>
              </ul>
            </div>

            {/* Əlaqə və Sosial Media */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
                Əlaqə və Sosial Media
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/70">
                <li>
                  E-poçt:{" "}
                  <a
                    href="mailto:eldostuholding@gmail.com"
                    className="text-white/90 underline-offset-4 hover:underline"
                  >
                    eldostuholding@gmail.com
                  </a>
                </li>
                <li className="pt-1">
                  <a
                    href="https://instagram.com/elgo.trip"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 transition hover:text-[#FF7A1A]"
                  >
                    Instagram: @elgo.trip
                  </a>
                </li>
                <li className="text-xs text-white/50">Veb: elgotrip.com</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
            <p>© 2026 ElGo. Bütün hüquqlar qorunur.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="transition hover:text-white/80"
              >
                Məxfilik siyasəti
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="transition hover:text-white/80"
              >
                İstifadə şərtləri
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Hüquqi və Məxfilik Modal Pəncərəsi */}
      {legalModal && (
        <div
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111318] p-6 text-white shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold sm:text-xl">
                {legalModal === "privacy" ? "Məxfilik Siyasəti" : "İstifadə Şərtləri"}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-lg border border-white/15 px-3 py-1 text-xs text-white/80 hover:bg-white/10"
              >
                Bağla
              </button>
            </div>

            {legalModal === "privacy" ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
                <p>
                  <strong className="text-white">1. Ümumi müddəalar:</strong> ElGo (elgotrip.com) istifadəçilərinin məxfiliyinə hörmətlə yanaşır. Platformadan istifadə zamanı axtarış parametrləriniz (istiqamət, tarix, büdcə) yalnız sizə uyğun nəticələri göstərmək məqsədilə emal olunur.
                </p>
                <p>
                  <strong className="text-white">2. Toplanan məlumatlar:</strong> "Təklif və iradlar" bölməsi vasitəsilə könüllü şəkildə təqdim etdiyiniz ad, e-poçt ünvanı və mesaj mətni yalnız sizinlə əlaqə saxlamaq və xidmət keyfiyyətini artırmaq üçün istifadə edilir.
                </p>
                <p>
                  <strong className="text-white">3. Üçüncü tərəf xidmətləri:</strong> Sayt daxilindəki bilet, otel və ya avtomobil icarəsi keçidləri rəsmi tərəfdaş platformalara yönləndirə bilər. Həmin platformalarda edilən əməliyyatlar müvafiq xidmət təminatçısının məxfilik qaydalarına tabedir.
                </p>
                <p>
                  <strong className="text-white">4. Əlaqə:</strong> Məxfiliklə bağlı bütün suallarınız üçün{" "}
                  <a href="mailto:eldostuholding@gmail.com" className="text-[#FF7A1A] underline">
                    eldostuholding@gmail.com
                  </a>{" "}
                  ünvanına müraciət edə bilərsiniz.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
                <p>
                  <strong className="text-white">1. Xidmətin mahiyyəti:</strong> ElGo səyahət marşrutlarını, müddəti və təxmini büdcəni müqayisə etməyə kömək edən məlumat və yönləndirmə platformasıdır.
                </p>
                <p>
                  <strong className="text-white">2. Qiymət və məlumat dəqiqliyi:</strong> Platformada göstərilən büdcə və səfər məlumatları məlumatlandırma xarakteri daşıyır. Yekun qiymət və mövcudluq keçid edilən tərəfdaş xidmət təminatçısının səhifəsində təsdiqlənir.
                </p>
                <p>
                  <strong className="text-white">3. İstifadəçi məsuliyyəti:</strong> İstifadəçi platformadan qanunvericiliyə uyğun şəkildə istifadə etməyi, yanlış və ya zərərli məlumat daxil etməməyi öhdəsinə götürür.
                </p>
                <p>
                  <strong className="text-white">4. Dəyişikliklər:</strong> ElGo xidmət keyfiyyətini artırmaq məqsədilə platformanın funksiyalarında və bu şərtlərdə yeniləmələr etmək hüququnu özündə saxlayır.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
</main>
    </div>
  );
}