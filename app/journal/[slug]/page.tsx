import "../../styles/story.css";
import "../../styles/journal.css";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { JOURNAL, journalPost, formatJournalDate } from "@/data/journal";
import { SITE_NAME, abs } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return JOURNAL.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/journal/${post.slug}`,
      images: [{ url: post.ogImage, width: 1600, height: 900, alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.ogImage] },
  };
}

export default async function JournalPostPage({ params }: Params) {
  const { slug } = await params;
  const post = journalPost(slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: abs(post.ogImage),
    datePublished: post.date,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: abs("/icon.png") } },
    mainEntityOfPage: abs(`/journal/${post.slug}`),
  };

  return (
    <main className="cc-story cc-journal">
      <JsonLd data={articleLd} />
      <article className="journal-article">
        <header className="journal-head">
          <p className="rule-kicker">
            <Link href="/journal" className="journal-back">Journal</Link> &middot; {formatJournalDate(post.date)}
          </p>
          <h1 className="journal-title">{post.title}</h1>
          <p className="journal-excerpt">{post.excerpt}</p>
        </header>

        <div className="journal-hero">
          <Image src={post.image} alt={post.imageAlt} width={1600} height={900} priority sizes="(max-width: 1000px) 100vw, 1000px" />
        </div>

        <div className="journal-body">
          <div className="prose">
            {post.intro.map((t) => <p key={t}>{t}</p>)}
          </div>

          {post.sections.map((s) => (
            <section key={s.heading} className="journal-section">
              <h2 className="journal-h2">
                {s.emoji && <span aria-hidden="true">{s.emoji} </span>}
                {s.heading}
              </h2>
              <div className="prose">
                {s.body.map((t) => <p key={t}>{t}</p>)}
              </div>
              {s.picks && (
                <ul className="journal-picks">
                  {s.picks.map((p) => (
                    <li key={p.name}>
                      <Link href={p.href} className={p.image.startsWith("/images/ess-") ? "journal-pick is-product" : "journal-pick"}>
                        <Image src={p.image} alt={p.name} width={600} height={750} sizes="(max-width: 700px) 50vw, 280px" />
                        <span className="journal-pick-name">{p.name}</span>
                        <span className="journal-pick-price">{p.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {s.cta && (
                <Link href={s.cta.href} className="btn-gold journal-cta">{s.cta.label} &rarr;</Link>
              )}
            </section>
          ))}

          <div className="journal-outro">
            {post.outro.map((t) => <p key={t}>{t}</p>)}
            <p className="journal-sign">Cash Culture</p>
            <p className="journal-tag">For the ones who build.</p>
          </div>
        </div>
      </article>
    </main>
  );
}
