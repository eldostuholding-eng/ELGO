"use client";

import React, { useEffect, useRef, useState } from "react";

export type LangCode = "AZ" | "RU" | "EN" | "TR" | "AR";

interface FlagOption {
  code: LangCode;
  name: string;
  flagUrl: string;
}

const FLAG_OPTIONS: FlagOption[] = [
  { code: "AZ", name: "Azərbaycan", flagUrl: "https://flagcdn.com/w80/az.png" },
  { code: "RU", name: "Русский", flagUrl: "https://flagcdn.com/w80/ru.png" },
  { code: "EN", name: "English", flagUrl: "https://flagcdn.com/w80/gb.png" },
  { code: "TR", name: "Türkçe", flagUrl: "https://flagcdn.com/w80/tr.png" },
  { code: "AR", name: "العربية", flagUrl: "https://flagcdn.com/w80/sa.png" },
];

interface FloatingFlagBarProps {
  lang: LangCode;
  onSelectLang: (code: LangCode) => void;
}

export default function FloatingFlagBar({
  lang,
  onSelectLang,
}: FloatingFlagBarProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isRtl = lang === "AR";

  const currentFlag =
    FLAG_OPTIONS.find((item) => item.code === lang) || FLAG_OPTIONS[0];

  // Kənara basanda açılan bayraq siyahısını bağla
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChoose = (code: LangCode) => {
    onSelectLang(code);
    setOpen(false);
  };

  return (
    <div
      ref={containerRef}
      className={`fixed top-20 z-50 flex flex-col items-center ${
        isRtl ? "left-4" : "right-4"
      }`}
    >
      {/* Yumru əsas dil düyməsi (müştəri buradan dili dəyişdiyini görür) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Dil seçimi"
        title="Dil seçimi"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg ring-2 ring-white transition-all duration-200 hover:scale-105 hover:bg-slate-800 active:scale-95"
      >
        {/* Yumru dil / qlobus ikonu */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>

        {/* Küncdə aktiv dilin yumru bayraq nişanı */}
        <span className="absolute -bottom-0.5 -right-0.5 h-5 w-5 overflow-hidden rounded-full ring-2 ring-slate-900">
          <img
            src={currentFlag.flagUrl}
            alt={currentFlag.code}
            className="h-full w-full object-cover"
          />
        </span>
      </button>

      {/* Aşağı doğru açılan yumru ölkə bayraqları */}
      {open && (
        <div className="mt-2.5 flex flex-col items-center gap-2 rounded-full bg-white/95 p-2 shadow-xl ring-1 ring-black/10 backdrop-blur-md">
          {FLAG_OPTIONS.map((item) => {
            const isSelected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => handleChoose(item.code)}
                title={`${item.name} (${item.code})`}
                aria-label={`${item.name} (${item.code})`}
                className={`group flex h-10 w-10 items-center justify-center overflow-hidden rounded-full transition-all duration-150 ${
                  isSelected
                    ? "scale-110 ring-2 ring-slate-900 ring-offset-2 ring-offset-white"
                    : "opacity-85 ring-1 ring-black/15 hover:scale-105 hover:opacity-100"
                }`}
              >
                <img
                  src={item.flagUrl}
                  alt={item.code}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}