"use client";

import React from "react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 flex flex-col justify-between px-6 py-8">
      {/* Yuxarı hissə: Loqo */}
      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <a href="/" className="inline-flex items-center gap-3">
          <img
            src="/elgologo.png"
            alt="ElGo Trip"
            className="h-10 w-auto object-contain"
          />
        </a>
      </header>

      {/* Mərkəz: Əsas elan mətni */}
      <section className="max-w-3xl w-full mx-auto text-center my-auto py-16">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 uppercase leading-tight">
          TEXNİKİ İŞLƏR GEDİR, YAXINDA SİZLƏRLƏYİK
        </h1>
      </section>

      {/* Aşağı hissə: Instagram və E-poçt */}
      <footer className="max-w-5xl w-full mx-auto pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
        <a
          href="https://instagram.com/elgo.trip"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-slate-800 hover:text-slate-950 hover:underline transition"
        >
          Instagram: @elgo.trip
        </a>

        <a
          href="mailto:eldostu.holding@gmail.com"
          className="font-medium text-slate-800 hover:text-slate-950 hover:underline transition"
        >
          eldostu.holding@gmail.com
        </a>
      </footer>
    </main>
  );
}