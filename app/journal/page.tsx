import "../styles/story.css";
import "../styles/journal.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JOURNAL, formatJournalDate } from "@/data/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Stories, gift guides and drops from Cash Culture. For the ones who build.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <main className="cc-story cc-journal">
      <section className="block journal-index">
        <div className="block-head">
          <p className="rule-kicker">The Journal</p>
          <h1 className="block-title">Stories from <em>the culture.</em></h1>
        </div>
        <div className="journal-list">
          {JOURNAL.map((p) => (
            <Link key={p.slug} href={`/journal/${p.slug}`} className="journal-card">
              <Image src={p.image} alt={p.imageAlt} width={1600} height={900} sizes="(max-width: 1000px) 100vw, 900px" />
              <div className="journal-card-body">
                <p className="journal-date">{formatJournalDate(p.date)}</p>
                <h2 className="journal-card-title">{p.title}</h2>
                <p className="journal-card-excerpt">{p.excerpt}</p>
                <span className="journal-read">Read the guide &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
