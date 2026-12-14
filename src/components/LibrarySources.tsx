import { useState } from "react";
import { surahData } from "@/lib/surahData";

const external = { target: "_blank", rel: "noopener noreferrer" };
const linkStyle = "inline-flex items-center min-h-11 underline underline-offset-4 hover:text-[var(--gold)]";
const card = "flex flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--panel)] p-4";

export default function LibrarySources() {
  const [number, setNumber] = useState("1");
  return (
    <details className="rounded-2xl border border-[var(--border)]">
      <summary className="cursor-pointer p-4 font-bold">مصادر المكتبة · الترجمات والأحاديث والكتب</summary>
      <div className="px-3 pb-3 text-sm">
        <p className="mb-3 text-[var(--muted)]">تفتح المواد في مواقعها الأصلية في علامة تبويب جديدة.</p>
        <div className="grid gap-3 md:grid-cols-3">
          <section className={card}>
            <h3 className="font-bold text-lg">ترجمة معاني القرآن</h3>
            <p>المصدر · QuranEnc.com</p>
            <select className="input" aria-label="اختر سورة لقراءة ترجمتها" value={number} onChange={e => setNumber(e.target.value)}>
              {surahData.map(s => <option key={s.number} value={s.number}>{s.name}</option>)}
            </select>
            <a {...external} className={linkStyle} href={`https://quranenc.com/ar/browse/english_saheeh/${number}`}>قراءة الترجمة الإنجليزية ↗</a>
            <a {...external} className={linkStyle} href="https://quranenc.com/ar/home">تصفّح اللغات الأخرى ↗</a>
          </section>
          <section className={card}>
            <h3 className="font-bold text-lg">موسوعة الأحاديث النبوية</h3>
            <p>المصدر · HadeethEnc.com</p>
            <blockquote className="font-headings text-xl leading-loose">«خيركم من تعلّم القرآن وعلّمه»</blockquote>
            <a {...external} className={linkStyle} href="https://hadeethenc.com/ar/browse/hadith/5913">شرح الحديث وترجماته ↗</a>
            <a {...external} className={linkStyle} href="https://hadeethenc.com/ar/home">تصفّح الموسوعة ↗</a>
          </section>
          <section className={card}>
            <h3 className="font-bold text-lg">دار الإسلام</h3>
            <p>المصدر · IslamHouse.com</p>
            {Object.entries({books:"الكتب", articles:"المقالات", audios:"الصوتيات"}).map(([key,label]) =>
              <a key={key} {...external} className={linkStyle} href={`https://islamhouse.com/ar/${key}/showall/1`}>{label} ↗</a>
            )}
          </section>
        </div>
      </div>
    </details>
  );
}
