"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_ELGO_DATA,
  ElgoData,
  Trip,
  loadElgoData,
  resetElgoData,
  saveElgoData,
} from "../../lib/elgo-store";

export default function AdminPage() {
  const [data, setData] = useState<ElgoData>(DEFAULT_ELGO_DATA);
  const [savedNotice, setSavedNotice] = useState("");
  const [newTag, setNewTag] = useState("");

  const [newTrip, setNewTrip] = useState({
    title: "",
    route: "",
    duration: "",
    price: "",
    tag: "Serfeli",
    summary: "",
  });

  const [dynamicInputs, setDynamicInputs] = useState<
    Record<number, { label: string; value: string }>
  >({});

  useEffect(() => {
    setData(loadElgoData());
  }, []);

  const notify = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(""), 2500);
  };

  const handleSaveAll = () => {
    saveElgoData(data);
    notify("Butun deyisiklikler yadda saxlanildi!");
  };

  const handleReset = () => {
    const fresh = resetElgoData();
    setData(fresh);
    notify("Ilkin veziyyete qaytarildi.");
  };

  const handleAddTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrip.title.trim() || !newTrip.route.trim()) return;

    const nextId =
      data.trips.length > 0
        ? Math.max(...data.trips.map((t) => t.id)) + 1
        : 1;

    const created: Trip = {
      id: nextId,
      title: newTrip.title.trim(),
      route: newTrip.route.trim(),
      duration: newTrip.duration.trim() || "2 gun / 1 gece",
      price: Number(newTrip.price) || 100,
      tag: newTrip.tag || "Serfeli",
      summary:
        newTrip.summary.trim() || "Yeni elave olunmus seyahet plani.",
      customFields: [],
    };

    const updated: ElgoData = {
      ...data,
      trips: [...data.trips, created],
    };

    setData(updated);
    saveElgoData(updated);
    setNewTrip({
      title: "",
      route: "",
      duration: "",
      price: "",
      tag: data.settings.tags.find((t) => t !== "Hamisi") || "Serfeli",
      summary: "",
    });
    notify("Yeni seyahet plani elave edildi!");
  };

  const updateTripField = <K extends keyof Trip>(
    tripId: number,
    field: K,
    value: Trip[K]
  ) => {
    setData((prev) => ({
      ...prev,
      trips: prev.trips.map((t) =>
        t.id === tripId ? { ...t, [field]: value } : t
      ),
    }));
  };

  const deleteTrip = (tripId: number) => {
    const updated = {
      ...data,
      trips: data.trips.filter((t) => t.id !== tripId),
    };
    setData(updated);
    saveElgoData(updated);
    notify("Plan silindi.");
  };

  const addCustomFieldToTrip = (tripId: number) => {
    const input = dynamicInputs[tripId];
    if (!input?.label.trim() || !input?.value.trim()) return;

    setData((prev) => ({
      ...prev,
      trips: prev.trips.map((t) => {
        if (t.id !== tripId) return t;
        const current = t.customFields || [];
        return {
          ...t,
          customFields: [
            ...current,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              label: input.label.trim(),
              value: input.value.trim(),
            },
          ],
        };
      }),
    }));

    setDynamicInputs((prev) => ({
      ...prev,
      [tripId]: { label: "", value: "" },
    }));
    notify("Yeni sahe elave olundu (Yadda saxla basmagi unutma).");
  };

  const removeCustomField = (tripId: number, fieldId: string) => {
    setData((prev) => ({
      ...prev,
      trips: prev.trips.map((t) => {
        if (t.id !== tripId) return t;
        return {
          ...t,
          customFields: (t.customFields || []).filter((f) => f.id !== fieldId),
        };
      }),
    }));
  };

  const addTag = () => {
    const clean = newTag.trim();
    if (!clean) return;
    if (data.settings.tags.includes(clean)) return;
    setData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        tags: [...prev.settings.tags, clean],
      },
    }));
    setNewTag("");
  };

  return (
    <div className="min-h-screen bg-[#091224] text-slate-100 font-sans">
      <header className="sticky top-0 z-20 border-b border-[#1D3A6F] bg-[#091224]/95 backdrop-blur py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl font-black">
              <span className="text-[#4B7BEC]">El</span>
              <span className="text-[#FF6B00]">Go</span>
            </span>
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#132548] text-slate-200 border border-[#1D3A6F]">
              Idareetme Paneli
            </span>
            {savedNotice && (
              <span className="text-xs font-semibold text-emerald-400">
                {savedNotice}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-xl border border-[#1D3A6F] bg-[#0E1B36] hover:bg-[#132548] px-4 py-2 text-xs sm:text-sm font-semibold transition"
            >
              Sayta bax
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-[#1D3A6F] bg-transparent hover:bg-[#132548] px-3 py-2 text-xs font-semibold text-slate-300 transition cursor-pointer"
            >
              Sifirla
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              className="rounded-xl bg-[#FF6B00] hover:bg-[#e05e00] px-5 py-2 text-xs sm:text-sm font-bold text-white transition cursor-pointer"
            >
              Yadda saxla
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        <section className="rounded-2xl border border-[#1D3A6F] bg-[#0E1B36]/80 p-6 space-y-5">
          <h2 className="text-lg font-bold text-white">
            1. Ana Sehife Metnleri ve Etiketler
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Ust kicik basliq
              </label>
              <input
                value={data.settings.eyebrow}
                onChange={(e) =>
                  setData({
                    ...data,
                    settings: { ...data.settings, eyebrow: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-[#1D3A6F] bg-[#091224] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Standart cixis seheri
              </label>
              <input
                value={data.settings.defaultFromCity}
                onChange={(e) =>
                  setData({
                    ...data,
                    settings: {
                      ...data.settings,
                      defaultFromCity: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#1D3A6F] bg-[#091224] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Esas basliq (1-ci setir)
              </label>
              <input
                value={data.settings.heroTitleLine1}
                onChange={(e) =>
                  setData({
                    ...data,
                    settings: {
                      ...data.settings,
                      heroTitleLine1: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#1D3A6F] bg-[#091224] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Esas basliq (2-ci setir)
              </label>
              <input
                value={data.settings.heroTitleLine2}
                onChange={(e) =>
                  setData({
                    ...data,
                    settings: {
                      ...data.settings,
                      heroTitleLine2: e.target.value,
                    },
                  })
                }
                className="w-full rounded-xl border border-[#1D3A6F] bg-[#091224] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">
              Qisa aciqlama metni
            </label>
            <input
              value={data.settings.heroSubtitle}
              onChange={(e) =>
                setData({
                  ...data,
                  settings: { ...data.settings, heroSubtitle: e.target.value },
                })
              }
              className="w-full rounded-xl border border-[#1D3A6F] bg-[#091224] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div className="pt-2 space-y-2">
            <label className="block text-xs text-slate-400">
              Filtr etiketleri (yeni etiket elave et)
            </label>
            <div className="flex flex-wrap gap-2">
              {data.settings.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-[#132548] border border-[#1D3A6F]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-sm pt-1">
              <input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Meselen: Yay, Vizasiz..."
                className="flex-1 rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-xs text-white"
              />
              <button
                type="button"
                onClick={addTag}
                className="rounded-xl bg-[#132548] hover:bg-[#1D3A6F] border border-[#1D3A6F] px-4 py-2 text-xs font-bold cursor-pointer"
              >
                + Etiket
              </button>
            </div>
          </div>
        </section>

        <form
          onSubmit={handleAddTrip}
          className="rounded-2xl border border-[#1D3A6F] bg-[#0E1B36]/80 p-6 space-y-4"
        >
          <h2 className="text-lg font-bold text-white">
            2. Yeni Seyahet Plani Elave Et
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              value={newTrip.title}
              onChange={(e) => setNewTrip({ ...newTrip, title: e.target.value })}
              placeholder="Planin adi"
              className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2.5 text-sm text-white"
            />
            <input
              value={newTrip.route}
              onChange={(e) => setNewTrip({ ...newTrip, route: e.target.value })}
              placeholder="Marsrut (Baki -> Quba)"
              className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2.5 text-sm text-white"
            />
            <input
              value={newTrip.duration}
              onChange={(e) =>
                setNewTrip({ ...newTrip, duration: e.target.value })
              }
              placeholder="Muddet (2 gun / 1 gece)"
              className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2.5 text-sm text-white"
            />
            <input
              type="number"
              value={newTrip.price}
              onChange={(e) => setNewTrip({ ...newTrip, price: e.target.value })}
              placeholder="Budce ($)"
              className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2.5 text-sm text-white"
            />
            <select
              value={newTrip.tag}
              onChange={(e) => setNewTrip({ ...newTrip, tag: e.target.value })}
              className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2.5 text-sm text-white"
            >
              {data.settings.tags
                .filter((t) => t !== "Hamisi")
                .map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
            </select>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              value={newTrip.summary}
              onChange={(e) =>
                setNewTrip({ ...newTrip, summary: e.target.value })
              }
              placeholder="Qisa tesvir..."
              className="flex-1 rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2.5 text-sm text-white"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#FF6B00] hover:bg-[#e05e00] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              + Plani elave et
            </button>
          </div>
        </form>

        <section className="space-y-4">
          <h2 className="text-lg font-bold text-white">
            3. Movcud Planlar ({data.trips.length})
          </h2>

          <div className="space-y-5">
            {data.trips.map((trip) => {
              const dyn = dynamicInputs[trip.id] || { label: "", value: "" };
              return (
                <div
                  key={trip.id}
                  className="rounded-2xl border border-[#1D3A6F] bg-[#0E1B36]/80 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#FF6B00]">
                      Plan #{trip.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteTrip(trip.id)}
                      className="text-xs font-semibold text-rose-400 hover:text-rose-300 cursor-pointer"
                    >
                      Plani sil
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input
                      value={trip.title}
                      onChange={(e) =>
                        updateTripField(trip.id, "title", e.target.value)
                      }
                      className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-sm text-white"
                    />
                    <input
                      value={trip.route}
                      onChange={(e) =>
                        updateTripField(trip.id, "route", e.target.value)
                      }
                      className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-sm text-white"
                    />
                    <input
                      value={trip.duration}
                      onChange={(e) =>
                        updateTripField(trip.id, "duration", e.target.value)
                      }
                      className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-sm text-white"
                    />
                    <input
                      type="number"
                      value={trip.price}
                      onChange={(e) =>
                        updateTripField(
                          trip.id,
                          "price",
                          Number(e.target.value) || 0
                        )
                      }
                      className="rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-sm text-white"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={trip.summary}
                    onChange={(e) =>
                      updateTripField(trip.id, "summary", e.target.value)
                    }
                    className="w-full rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-sm text-white"
                  />

                  <div className="pt-3 border-t border-[#1D3A6F]/70 space-y-2">
                    <p className="text-xs font-semibold text-slate-300">
                      Elave dinamik saheler (sonradan lazim olan melumat ucun)
                    </p>

                    {(trip.customFields || []).length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {(trip.customFields || []).map((f) => (
                          <div
                            key={f.id}
                            className="flex items-center gap-2 rounded-lg bg-[#132548] border border-[#1D3A6F] px-3 py-1.5 text-xs"
                          >
                            <span className="text-slate-300 font-semibold">
                              {f.label}:
                            </span>
                            <span className="text-white">{f.value}</span>
                            <button
                              type="button"
                              onClick={() => removeCustomField(trip.id, f.id)}
                              className="text-rose-400 hover:text-rose-300 ml-1 cursor-pointer"
                            >
                              x
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        value={dyn.label}
                        onChange={(e) =>
                          setDynamicInputs((prev) => ({
                            ...prev,
                            [trip.id]: { ...dyn, label: e.target.value },
                          }))
                        }
                        placeholder="Sahe adi (meselen: Viza)"
                        className="sm:w-48 rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-xs text-white"
                      />
                      <input
                        value={dyn.value}
                        onChange={(e) =>
                          setDynamicInputs((prev) => ({
                            ...prev,
                            [trip.id]: { ...dyn, value: e.target.value },
                          }))
                        }
                        placeholder="Deyer (meselen: Teleb olunmur)"
                        className="flex-1 rounded-xl border border-[#1D3A6F] bg-[#091224] px-3 py-2 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => addCustomFieldToTrip(trip.id)}
                        className="rounded-xl bg-[#132548] hover:bg-[#1D3A6F] border border-[#1D3A6F] px-4 py-2 text-xs font-bold cursor-pointer"
                      >
                        + Sahe elave et
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}