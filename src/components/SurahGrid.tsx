"use client";

import MiniIcon from "./MiniIcon";
import LibrarySources from './LibrarySources';
import { useState } from "react";
import type { FavoriteSurah, SurahMeta } from "@/lib/types";
import { surahData } from "@/lib/surahData";
import { toEasternNumbers } from "@/lib/utils";

interface SurahGridProps {
  favorites: FavoriteSurah[];
  completed: number[];
  onOpen: (n: number) => void;
  onToggleFavorite: (s: SurahMeta) => void;
  isFavorite: (n: number) => boolean;
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
    .replace(/[ـً-ْٰ]/g, "").replace(/[إأآٱ]/g, "ا").trim()
    .replace(/^سور[ةه]\s*/, "");
}

const views = ["الكل", "مكية", "مدنية", "المفضلة", "المتبقية"] as const;
type View = typeof views[number];

export default function SurahGrid({ favorites, completed, onOpen, onToggleFavorite, isFavorite }: SurahGridProps) {
  const [filter, setFilter] = useState("");
  const [view, setView] = useState<View>("الكل");
  const [sort, setSort] = useState("default");
  const query = normalize(filter);
  const done = new Set(completed);
  const list = surahData.filter(s => {
    if (view === "المفضلة" && !isFavorite(s.number)) return false;
    if (view === "المتبقية" && done.has(s.number)) return false;
    if ((view === "مكية" || view === "مدنية") && s.type !== view) return false;
    return String(s.number) === query ||
      [s.name, s.englishName, s.englishNameTranslation].some(name => normalize(name).includes(query));
  });
  if (sort === "longest") list.sort((a,b) => b.verses - a.verses);
  if (sort === "shortest") list.sort((a,b) => a.verses - b.verses);

  return (
    <section dir="rtl" className="fade-in space-y-5" aria-label="فهرس السور">
      <div className="rounded-3xl border border-[var(--border)] p-4 sm:p-6 space-y-5"
        style={{background:"linear-gradient(120deg,var(--panel-solid) 40%,var(--gold-soft))"}}>
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h2 className="font-headings text-3xl font-bold">فهرس السور</h2>
          <div className="w-full sm:w-56 text-sm">
            <div className="flex justify-between mb-2"><span>تقدّم الختمة</span>
              <b>{toEasternNumbers(done.size)} من {toEasternNumbers(surahData.length)} سورة</b>
            </div>
            <div className="rounded-full h-1.5 overflow-hidden bg-[var(--border)]">
              <div className="h-full bg-[var(--gold)]" style={{width: done.size / surahData.length * 100 + "%"}} />
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <svg aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
            </svg>
            <input type="search" className="input !pr-12 h-12" aria-label="بحث باسم السورة أو رقمها"
              placeholder="اسم السورة أو رقمها" value={filter} onChange={e => setFilter(e.target.value)} />
          </div>
          <select className="input sm:!w-auto h-12 text-sm" aria-label="ترتيب السور" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">ترتيب المصحف</option>
            <option value="longest">الأطول أولًا</option>
            <option value="shortest">الأقصر أولًا</option>
          </select>
        </div>
        <div className="flex items-center flex-wrap gap-2 text-sm">
          {views.map(v => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}
            className={`rounded-full px-4 min-h-11 border transition-colors ${view === v
              ? "bg-[var(--gold-soft)] border-[var(--gold)] font-bold"
              : "border-[var(--border)] hover:border-[var(--gold)]"}`}>
            {v}{v === "المفضلة" && " · " + toEasternNumbers(favorites.length)}
          </button>)}
          <span role="status" className="ms-auto text-[var(--muted)]">النتائج {toEasternNumbers(list.length)}</span>
        </div>
      </div>
      <LibrarySources />
      <div className="grid gap-3 [grid-template-columns:repeat(auto-fill,minmax(min(100%,285px),1fr))]">
        {list.map(s => {
          const fav = isFavorite(s.number);
          return (
            <div key={s.number} className="flex items-center rounded-2xl border border-[var(--border)] bg-[var(--panel)] hover:border-[var(--gold)] focus-within:border-[var(--gold)] transition-colors">
              <button className="flex items-center gap-5 flex-1 min-w-0 text-right py-5 pr-5 rounded-2xl" onClick={() => onOpen(s.number)}>
                <span className="grid place-items-center shrink-0 w-11 h-11 rotate-45 rounded-xl border border-[var(--gold)] bg-[var(--gold-soft)]">
                  <b className="-rotate-45">{toEasternNumbers(s.number)}</b>
                </span>
                <span className="min-w-0">
                  <span className="block font-headings font-bold text-2xl">{s.name}</span>
                  <span dir="ltr" className="block text-xs text-[var(--muted)] my-1 break-words">{s.englishName} · {s.englishNameTranslation}</span>
                  <span className="text-sm">{s.type} · {toEasternNumbers(s.verses)} آية
                    {done.has(s.number) && <span className="ms-2 font-bold"><MiniIcon name="check" /> تمت</span>}
                  </span>
                </span>
              </button>
              <button aria-label={"تفضيل سورة " + s.name} aria-pressed={fav} title={fav ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                className="grid place-items-center shrink-0 w-11 h-11 ml-2 rounded-full hover:bg-[var(--gold-soft)]"
                onClick={() => onToggleFavorite(s)}>
                <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill={fav ? "var(--gold)" : "none"} aria-hidden="true">
                  <path d="M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z"/>
                </svg>
              </button>
            </div>
          );
        })}
      </div>
      {!list.length && <div className="text-center py-10">
        <p>{view === "المفضلة" && !favorites.length ? "اضغط على القلب بجوار السورة لإضافتها إلى المفضلة" :
          view === "المتبقية" && done.size === surahData.length ? "أتممت قراءة جميع السور" : "لا توجد سور تطابق اختياراتك"}</p>
        <button className="underline p-3" onClick={() => {setFilter(""); setView("الكل"); setSort("default");}}>عرض جميع السور</button>
      </div>}
    </section>
  );
}

