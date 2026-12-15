import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { surahData } from "@/lib/surahData";
import { toEasternNumbers } from "@/lib/utils";

type Props = { params: { id: string } };
type Verse = { verse_key: string; text_uthmani: string };
export const dynamicParams = false;
export function generateStaticParams() {
  return surahData.map(s => ({ id: String(s.number) }));
}

function chapter(id: string) {
  return surahData.find(s => String(s.number) === id) ?? notFound();
}

export function generateMetadata({ params }: Props): Metadata {
  const s = chapter(params.id);
  const title = `سورة ${s.name} مكتوبة كاملة بالرسم العثماني | مصحف الشاملة`;
  const description = `اقرأ سورة ${s.name} كاملة بالرسم العثماني. سورة ${s.type}، ترتيبها ${s.number} في المصحف وعدد آياتها ${s.verses}. افتح القارئ للاستماع إلى التلاوة وقراءة تفسير الآيات.`;
  const url = `/surah/${s.number}`;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "مصحف الشاملة", images: ["/icon.png"] },
    twitter: { card: "summary", title, description, images: ["/icon.png"] }
  };
}

async function versesFor(id: number, count: number): Promise<Verse[]> {
  const response = await fetch("https://api.quran.com/api/v4/quran/verses/uthmani", { cache: "force-cache" });
  if (!response.ok) throw Error("Quran source HTTP " + response.status);
  const { verses }: { verses: Verse[] } = await response.json();
  const rows = verses.filter(v => v.verse_key.startsWith(id + ":"));
  if (rows.length !== count || rows.some((v,i) => v.verse_key !== id + ":" + (i+1) || !v.text_uthmani?.trim())) {
    throw Error("Incomplete surah " + id);
  }
  return rows;
}

export default async function SurahPage({ params }: Props) {
  const s = chapter(params.id);
  const verses = await versesFor(s.number, s.verses);
  const origin = "https://quran.vanitasx.com";
  const crumbs = {
    "@context":"https://schema.org", "@type":"BreadcrumbList",
    itemListElement: [
      { "@type":"ListItem", position:1, name:"مصحف الشاملة", item:origin+"/" },
      { "@type":"ListItem", position:2, name:"فهرس السور", item:origin+"/surah" },
      { "@type":"ListItem", position:3, name:"سورة "+s.name, item:origin+"/surah/"+s.number }
    ]
  };
  return <main className="mx-auto max-w-4xl px-4 py-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(crumbs)}} />
    <nav className="flex justify-between"><a href="/">مصحف الشاملة</a><a href="/surah">فهرس السور</a></nav>
    <header className="text-center my-10">
      <h1 className="font-headings text-4xl text-[var(--gold)]">سورة {s.name}</h1>
      <p className="my-5">{s.type} · ترتيبها {toEasternNumbers(s.number)} · عدد الآيات {toEasternNumbers(s.verses)}</p>
      <a href={`/?surah=${s.number}`} className="btn inline-block">الاستماع والتفسير</a>
    </header>
    <article className="card font-quran text-2xl sm:text-3xl !leading-[2.4] text-justify">
      {s.number !== 1 && s.number !== 9 && <p className="text-center mb-4">{(await versesFor(1,7))[0].text_uthmani}</p>}
      {verses.map((v,i) => <span key={v.verse_key} id={String(i+1)}>{v.text_uthmani} <span className="text-[var(--gold)] whitespace-nowrap">﴿{toEasternNumbers(i+1)}﴾</span>{" "}</span>)}
    </article>
    <p className="text-sm text-center my-6 text-[var(--muted)]">مصدر النص العثماني <a className="underline" href={`https://quran.com/${s.number}`}>Quran.com</a></p>
    <nav className="flex justify-between gap-4 flex-wrap">{surahData.filter(x=>Math.abs(x.number-s.number)===1).map(x=>
      <a key={x.number} href={`/surah/${x.number}`} className="btn-ghost">{x.number<s.number?"السابقة":"التالية"} · {x.name}</a>)}</nav>
  </main>;
}
