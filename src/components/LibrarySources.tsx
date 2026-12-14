import MiniIcon from "./MiniIcon";
import { useEffect, useState } from "react";
import { surahData } from "@/lib/surahData";
import { toEasternNumbers } from "@/lib/utils";

const sections = ["ترجمة المعاني", "حديث وشرح", "كتب وصوتيات"];
const external = { target: "_blank", rel: "noopener noreferrer" };
const link = "inline-flex items-center min-h-11 underline underline-offset-4 hover:text-[var(--gold)]";

function SourceText({ url, english }: { url: string; english: boolean }) {
  const [text, setText] = useState("");
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(() => controller.abort(), 12000);
    fetch(url, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then(data => {
        const value = english ? data.result?.translation : data.explanation;
        if (typeof value !== "string" || !value.trim()) throw Error();
        if (active) setText(value);
      })
      .catch(() => { if (active) setFailed(true); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [url, english]);
  return <div role="status" className="my-3 rounded-2xl bg-[var(--panel)] p-4 leading-8">
    {text ? <p lang={english ? "en" : "ar"} dir={english ? "ltr" : "rtl"}>{text}</p>
      : failed ? "تعذّر تحميل النص. يمكنك فتح المصدر مباشرة من الرابط أدناه." : "جارٍ جلب النص من المصدر…"}
  </div>;
}

export default function LibrarySources() {
  const [tab, setTab] = useState(0);
  const [number, setNumber] = useState(1);
  const [verse, setVerse] = useState(1);
  const [open, setOpen] = useState(false);
  const url = `https://quranenc.com/api/v1/translation/aya/english_saheeh/${number}/${verse}`;
  return (
    <details className="library-panel rounded-3xl border border-[var(--border)]" onToggle={e => setOpen(e.currentTarget.open)}>
      <summary className="cursor-pointer px-5 py-4 font-bold">مكتبة المعرفة <span className="block mt-1 text-xs font-normal text-[var(--muted)]">ترجمات القرآن · شرح الحديث · التفسير والكتب</span></summary>
      {open && <div className="p-4 sm:px-6 border-t border-[var(--border)]">
        <div className="flex flex-wrap gap-2 mb-5">
          {sections.map((item,i) => <button key={item} aria-pressed={tab === i} onClick={() => setTab(i)}
            className="rounded-full px-4 py-3 text-sm border border-[var(--border)] aria-pressed:bg-[var(--gold-soft)] aria-pressed:border-[var(--gold)]">{item}</button>)}
        </div>
        {tab === 0 && <>
          <h3 className="font-bold mb-3">ترجمة المعاني إلى الإنجليزية · مركز نور إنترناشونال</h3>
          <div className="grid grid-cols-2 gap-3">
            <label>السورة<select className="input mt-2" value={number} onChange={e => {setNumber(+e.target.value); setVerse(1);}}>
              {surahData.map(s => <option key={s.number} value={s.number}>{s.name}</option>)}
            </select></label>
            <label>الآية<select className="input mt-2" value={verse} onChange={e => setVerse(+e.target.value)}>
              {Array.from({length: surahData[number-1].verses},(_,i) => <option key={i} value={i+1}>{toEasternNumbers(i+1)}</option>)}
            </select></label>
          </div>
          <SourceText key={url} url={url} english />
          <div className="flex flex-wrap justify-between gap-2">
            <a {...external} className={link} href={`https://quranenc.com/ar/browse/english_saheeh/${number}#${verse}`}>المصدر · QuranEnc.com <MiniIcon name="external" /></a>
            <a {...external} className={link} href="https://quranenc.com/ar/home">لغات أخرى <MiniIcon name="external" /></a>
          </div>
        </>}
        {tab === 1 && <>
          <blockquote className="font-headings text-2xl">«خيركم من تعلم القرآن وعلمه»</blockquote>
          <SourceText key="5913" url="https://hadeethenc.com/api/v1/hadeeths/one/?language=ar&id=5913" english={false} />
          <a {...external} className={link} href="https://hadeethenc.com/ar/browse/hadith/5913">المصدر · HadeethEnc.com <MiniIcon name="external" /></a>
          <a {...external} className={link+" ms-5"} href="https://hadeethenc.com/ar/home">كل الأحاديث <MiniIcon name="external" /></a>
        </>}
        {tab === 2 && <>
          <h3 className="font-bold">دار الإسلام · IslamHouse.com</h3>
          <div className="grid gap-3 sm:grid-cols-2 mt-3">
            {Object.entries({"books/229635":"التفسير الميسر","books/showall/1":"جميع الكتب","articles/showall/1":"المقالات","audios/showall/1":"الصوتيات"}).map(([path,label]) =>
              <a key={path} {...external} className="rounded-xl border border-[var(--border)] p-4 hover:bg-[var(--gold-soft)]" href={`https://islamhouse.com/ar/${path}`}>{label} <MiniIcon name="external" /></a>)}
          </div>
        </>}
      </div>}
    </details>
  );
}
