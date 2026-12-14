"use client";

import MiniIcon from "./MiniIcon";
import { useEffect, useState } from "react";
import type { LastRead, SectionId } from "@/lib/types";
import { fetchVerseOfDay } from "@/lib/api";
import LibrarySources from "./LibrarySources";
import PrayerTimesCard from "@/components/PrayerTimesCard";
import KhatmaCard from "@/components/KhatmaCard";
import KhatmaPlanCard from "@/components/KhatmaPlanCard";
import StatsCard from "@/components/StatsCard";
import { surahData } from "@/lib/surahData";
import type { StatsData } from "@/lib/stats";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface VerseOfDayData {
  surahNumber: number;
  surahName: string;
  surahEnglish: string;
  ayahNumber: number;
  text: string;
  tafsir: string | null;
  type: string;
}

interface HomeSectionProps {
  lastRead: LastRead | null;
  onContinue: (lr: LastRead) => void;
  onOpenSurah: (n: number) => void;
  onGoto: (s: SectionId) => void;
  khatmaCompleted: number[];
  onResetKhatma: () => void;
  stats: StatsData;
  dailyGoal: number;
  onGoal: (g: number) => void;
}

// مفاتيح الأقسام القابلة للإخفاء
const HIDEABLE = [
  { id: "stats", label: "الإحصاءات والورد اليومي" },
  { id: "khatma", label: "متتبّع الختمة" },
  { id: "plan", label: "خطة الختمة" },
  { id: "prayers", label: "مواقيت الصلاة" },
  { id: "verse", label: "آية اليوم" },
  { id: "quick", label: "فتح سريع" },
] as const;

export default function HomeSection({
  lastRead,
  onContinue,
  onOpenSurah,
  onGoto,
  khatmaCompleted,
  onResetKhatma,
  stats,
  dailyGoal,
  onGoal,
}: HomeSectionProps) {
  const [odayVerse, setOdayVerse] = useState<VerseOfDayData | null>(null);
  const [odayLoading, setOdayLoading] = useState(true);
  const [showTafsir, setShowTafsir] = useState(false);
  const hiddenLS = useLocalStorage<string[]>("quranHomeHidden", []);
  const hidden = hiddenLS.value;
  const [customize, setCustomize] = useState(false);
  const isVisible = (id: string) => !hidden.includes(id);
  const toggleVisible = (id: string) => {
    hiddenLS.setValue(
      hidden.includes(id) ? hidden.filter((x) => x !== id) : [...hidden, id]
    );
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const data = await fetchVerseOfDay();
        if (alive) setOdayVerse(data);
      } catch {
        /* تجاهل */
      }
      if (alive) setOdayLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const quickPick = [
    { n: 1, name: "الفاتحة" },
    { n: 18, name: "الكهف" },
    { n: 36, name: "يس" },
    { n: 55, name: "الرحمن" },
    { n: 67, name: "الملك" },
    { n: 2, name: "البقرة" },
  ];

  return (
    <div className="space-y-6 fade-in">
      {/* البوابة الرئيسية */}
      <div
        className="rounded-3xl px-4 py-8 md:p-12 text-center relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at top, var(--gold-soft), transparent 75%), var(--panel-solid)",
          border: "1px solid var(--border)",
        }}
      >
        <div className="bismillah !mb-4">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        <h2 className="font-headings text-3xl md:text-4xl font-bold gold-text mb-4">
          مصحف الشاملة
        </h2>
        <p className="text-[var(--muted)] max-w-xl mx-auto leading-8">
          اقرأ القرآن الكريم بالرسم العثماني، واستمع إلى التلاوات،
          وابحث في الآيات واقرأ تفسيرها.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mt-6">
          {lastRead && <button className="btn text-base !py-3" onClick={() => onContinue(lastRead)}>تابع سورة {lastRead.surahName} · آية {lastRead.ayahNumber}</button>}
          <button className="btn text-base !px-7 !py-3" onClick={() => onGoto("surahs")}>
            فهرس السور
          </button>
          <button className="btn-ghost text-base !px-7 !py-3" onClick={() => onGoto("search")}>
            البحث في الآيات
          </button>
        </div>
      </div>

      <LibrarySources />
      {/* اختيار سريع */}
      {isVisible("quick") && (
        <div className="rounded-3xl p-3 sm:p-5">
        <h3 className="section-title !text-xl mb-4">سور للقراءة السريعة</h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {quickPick.map((s) => (
            <button
              key={s.n}
              onClick={() => onOpenSurah(s.n)}
              className="rounded-2xl py-4 bg-[var(--panel)] border border-[var(--border)] hover:border-[var(--gold)] transition-colors"
            >
              <span className="block font-headings text-xl font-bold">
                {s.name}
              </span>
              <span className="text-[10px] text-[var(--muted)]">سورة {s.n}</span>
            </button>
          ))}
        </div>
      </div>
      )}
      {/* زر تخصيص الصفحة الرئيسية */}
      <div className="flex justify-end">
        <button aria-expanded={customize} className="btn-ghost !py-3 !px-4 text-sm" onClick={() => setCustomize((v) => !v)}>
          {customize ? <><MiniIcon name="close" /> إنهاء التخصيص</> : <><MiniIcon name="settings" /> تخصيص الصفحة</>}
        </button>
      </div>
      {customize && (
        <div className="card !p-4 fade-in">
          <p className="text-xs text-[var(--muted)] mb-3">فعّل أو أخفِ ما لا تريده من الصفحة الرئيسية:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {HIDEABLE.map((h) => (
              <label
                key={h.id}
                className="flex items-center gap-2 text-sm cursor-pointer rounded-xl px-3 py-2 border border-[var(--border)]"
                style={isVisible(h.id) ? { borderColor: "var(--gold)" } : undefined}
              >
                <input
                  type="checkbox"
                  checked={isVisible(h.id)}
                  onChange={() => toggleVisible(h.id)}
                  className="accent-[var(--gold)]"
                />
                {h.label}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* متابعة القراءة */}


      {/* إحصاءات القراءة + الورد اليومي */}
      {isVisible("stats") && <StatsCard stats={stats} goal={dailyGoal} onGoal={onGoal} />}

      {/* متتبّع ختمة القرآن */}
      {isVisible("khatma") && (
        <KhatmaCard
          completed={khatmaCompleted}
          lastCompleted={
            khatmaCompleted.length
              ? surahData.find((s) => s.number === khatmaCompleted[khatmaCompleted.length - 1]) || null
              : null
          }
          onReset={onResetKhatma}
        />
      )}

      {/* خطة الختمة: جدولة يومية تلقائية + تذكير */}
      {isVisible("plan") && <KhatmaPlanCard stats={stats} onOpenSurah={onOpenSurah} />}

      {/* مواقيت الصلاة */}
      {isVisible("prayers") && <PrayerTimesCard />}

      {/* آية اليوم */}
      {isVisible("verse") && (
        <div className="card !p-6 md:!p-8 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h3 className="section-title !text-xl"><MiniIcon name="spark" /> آية اليوم</h3>
          {odayVerse && (
            <span className="text-xs text-[var(--muted)]">
              سورة {odayVerse.surahName} ({odayVerse.type}) — آية {odayVerse.ayahNumber}
            </span>
          )}
        </div>

        {odayLoading ? (
          <div className="flex justify-center py-8">
            <div className="loader-ring" />
          </div>
        ) : odayVerse ? (
          <>
            <p className="ayah-text text-center leading-loose">
              ﴿ {odayVerse.text} ﴾
            </p>
            {showTafsir && odayVerse.tafsir && (
              <div className="mt-5 rounded-xl p-4 fade-in" style={{ background: "var(--gold-soft)" }}>
                <p className="text-xs text-[var(--gold)] mb-2 font-bold">التفسير الميسّر:</p>
                <p className="tafsir-body !text-base !leading-8">{odayVerse.tafsir}</p>
              </div>
            )}
            <div className="flex justify-center gap-3 mt-5 flex-wrap">
              <button
                className="btn-ghost text-sm"
                onClick={() => setShowTafsir((v) => !v)}
              >
                {showTafsir ? "إخفاء التفسير" : <><MiniIcon name="book" /> عرض التفسير</>}
              </button>
              <button
                className="btn text-sm"
                onClick={() => onOpenSurah(odayVerse.surahNumber)}
              >
                قراءة السورة كاملة ←
              </button>
            </div>
          </>
        ) : (
          <p className="text-center text-[var(--muted)] py-8">
            تعذر تحميل آية اليوم
          </p>
        )}
        </div>
      )}

    </div>
  );
}



