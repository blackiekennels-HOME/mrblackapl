import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ArticleCard, EditorialNotice, useResourceSEO } from "./Resources";
import { articles } from "./resources-content";

export default function Blog() {
  useResourceSEO(
    "Stories & Guides",
    "Read practical animal welfare guidance, community learning and the history behind Mr. Black APL.",
    "/blog",
    "/images/resources/adoption-editorial.jpg",
  );
  return (
    <div style={{ background: "oklch(0.08 0 0)" }}>
      <section className="py-20 md:py-28" style={{ background: "#080808" }}>
        <div className="container">
          <p className="section-label">Stories & updates</p>
          <div className="gold-line" />
          <h1 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            Stories, learning and <span style={{ color: "#E49000" }}>community.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed" style={{ color: "oklch(0.7 0 0)" }}>
            Explore practical guides, volunteer learning and the values behind Mr. Black APL.
          </p>
          <EditorialNotice />
          <Link href="/resources" className="btn-gold mt-7 inline-flex items-center gap-2">Visit the Knowledge Centre <ArrowRight size={16} /></Link>
        </div>
      </section>
      <section className="py-14 md:py-18">
        <div className="container">
          <div className="mb-8">
            <p className="section-label">From the Knowledge Centre</p>
            <div className="gold-line" />
            <h2 className="mt-3 text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Guides & <span style={{ color: "#E49000" }}>stories</span></h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: "oklch(0.62 0 0)" }}>
              Photos labeled “Mr. Black APL photo” come from the League’s own archive. Other images are illustrative stock and do not depict League cases, volunteers or animals available for adoption.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{articles.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
        </div>
      </section>
    </div>
  );
}

