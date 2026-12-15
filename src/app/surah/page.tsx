import { surahData } from "@/lib/surahData";
import { toEasternNumbers } from "@/lib/utils";

const title = "فهرس سور القرآن الكريم بالترتيب | مصحف الشاملة";
const description = "تصفّح سور القرآن الكريم كاملة من الفاتحة إلى الناس حسب ترتيب المصحف، مع عدد آيات كل سورة وبيان المكي والمدني.";
export const metadata = {
  title, description, alternates: { canonical: "/surah" },
  openGraph: { title, description, url: "/surah", images: ["/icon.png"] },
  twitter: { card: "summary", title, description, images: ["/icon.png"] }
};
export default function Index() {
  return <main className="max-w-5xl mx-auto px-4 py-8">
    <a href="/" className="underline">مصحف الشاملة</a>
    <h1 className="font-headings text-4xl text-center my-8">فهرس سور القرآن الكريم</h1>
    <nav className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {surahData.map(s=><a key={s.number} className="card card-hover" href={`/surah/${s.number}`}>
        <strong className="font-headings text-[var(--gold)] text-2xl">{toEasternNumbers(s.number)} · سورة {s.name}</strong>
        <span className="block mt-2 text-sm">{s.type} · عدد الآيات {toEasternNumbers(s.verses)}</span>
      </a>)}
    </nav>
  </main>;
}
