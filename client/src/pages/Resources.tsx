import { useEffect, useMemo, useState } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Heart, HeartHandshake, PawPrint, Search, Share2, ShieldCheck, Users } from "lucide-react";
import type { ResourceArticle } from "./resources-content";
import { academyPaths, articles, getArticle, getCategory, resourceCategories } from "./resources-content";

const gold = "#E49000";
const muted = "oklch(0.63 0 0)";
const text = "oklch(0.78 0 0)";

function upsertMeta(selector: string, attribute: string, key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function useResourceSEO(title: string, description: string, path: string, image?: string, structuredData?: Record<string, unknown>) {
  useEffect(() => {
    const url = "https://mrblackapl.co.ke" + path;
    const fullTitle = title + " | Mr. Black APL Resources";
    const imageUrl = image ? new URL(image, window.location.origin).href : "https://mrblackapl.co.ke/logo.png";
    document.title = fullTitle;
    upsertMeta('meta[name="description"]', "name", "description", description);
    upsertMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    upsertMeta('meta[property="og:description"]', "property", "og:description", description);
    upsertMeta('meta[property="og:url"]', "property", "og:url", url);
    upsertMeta('meta[property="og:type"]', "property", "og:type", structuredData?.["@type"] === "Article" ? "article" : "website");
    upsertMeta('meta[property="og:image"]', "property", "og:image", imageUrl);
    upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", imageUrl);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
    const schema = document.querySelector<HTMLScriptElement>("#resource-structured-data") || document.createElement("script");
    schema.id = "resource-structured-data";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify(structuredData || { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url });
    document.head.appendChild(schema);
  }, [title, description, path, image, structuredData]);
}

export function EditorialNotice() {
  return <p className="mt-2 text-xs" style={{ color: "oklch(0.58 0 0)" }}>Photos labeled “Mr. Black APL photo” are from the League’s archive. Other images are illustrative stock and do not depict League cases or animals available for adoption.</p>;
}

function Cover({ image, alt, title, compact = false }: { image: string; alt: string; title: string; compact?: boolean }) {
  const isAplPhoto = image.includes("/apl-");
  return image ? (
    <div className="relative overflow-hidden" style={{ aspectRatio: compact ? "16 / 10" : "16 / 8", background: "#171717" }}>
      <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      <span className="absolute left-3 top-3 rounded px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider" style={{ background: "rgba(0,0,0,.78)", color: "#f5f5f5" }}>{isAplPhoto ? "Mr. Black APL photo" : "Illustrative stock photo"}</span>
      {isAplPhoto && <img src="/logo.png" alt="" aria-hidden="true" className="absolute bottom-3 right-3 h-8 w-8 rounded-full bg-black/60 p-1 object-contain opacity-90" />}
    </div>
  ) : (
    <div aria-label={title + " branded illustration"} className="flex items-center justify-center overflow-hidden" style={{ aspectRatio: compact ? "16 / 10" : "16 / 8", background: "radial-gradient(ellipse at 50% 35%, #30220c, #101010 70%)", borderBottom: "1px solid rgba(228,144,0,.25)" }}>
      <div className="px-6 py-5 text-center">
        <Heart size={26} className="mx-auto mb-3" color={gold} aria-hidden="true" />
        <p className="text-xs uppercase tracking-[.24em]" style={{ color: "#d7c4a1" }}>A legacy of care</p>
        <p className="mt-2 text-lg font-semibold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>In memory of Blackie</p>
      </div>
    </div>
  );
}

function CategoryIcon({ name }: { name: string }) {
  const props = { size: 25, color: gold, strokeWidth: 1.5, "aria-hidden": true as const };
  if (name === "users" || name === "community") return <Users {...props} />;
  if (name === "paw") return <PawPrint {...props} />;
  if (name === "book") return <BookOpen {...props} />;
  if (name === "legacy") return <HeartHandshake {...props} />;
  if (name === "heart") return <Heart {...props} />;
  return <ShieldCheck {...props} />;
}

export function ArticleCard({ article }: { article: ResourceArticle }) {
  return (
    <article className="apl-card overflow-hidden">
      <Link href={"/resources/" + article.slug}>
        <div className="block cursor-pointer">
          <Cover image={article.image} alt={article.imageAlt} title={article.title} compact />
          <div className="p-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest" style={{ color: gold }}>{article.category}</p>
            <h3 className="mb-2 text-xl font-bold leading-snug text-white" style={{ fontFamily: "'Playfair Display', serif" }}>{article.title}</h3>
            <p className="mb-4 text-sm leading-relaxed" style={{ color: muted }}>{article.excerpt}</p>
            <div className="flex items-center justify-between text-xs" style={{ color: muted }}>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span className="inline-flex items-center gap-1 font-semibold" style={{ color: gold }}>Read article <ArrowRight size={14} /></span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-KE", { day: "numeric", month: "long", year: "numeric" }).format(new Date(date + "T12:00:00"));
}

function SearchAndFilter({ query, setQuery, category, setCategory }: { query: string; setQuery: (value: string) => void; category: string; setCategory: (value: string) => void }) {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_19rem]">
      <label className="flex items-center gap-3 rounded border px-4" style={{ borderColor: "oklch(1 0 0 / 14%)", background: "#111" }}>
        <Search size={18} color={gold} aria-hidden="true" />
        <span className="sr-only">Search resource titles and descriptions</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-h-12 w-full bg-transparent text-white outline-none placeholder:text-neutral-500" placeholder="Search articles and guides" />
      </label>
      <label className="flex items-center rounded border px-3" style={{ borderColor: "oklch(1 0 0 / 14%)", background: "#111" }}>
        <span className="sr-only">Filter resources by category</span>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-12 w-full bg-transparent text-white outline-none">
          <option value="all">All categories</option>
          {resourceCategories.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
        </select>
      </label>
    </div>
  );
}

export function ResourcesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const description = "Practical guidance, stories and resources to help us build a world where every life deserves a second chance.";
  useResourceSEO("Learn. Care. Advocate.", description, "/resources", "/images/resources/adoption-editorial.jpg");
  const filtered = useMemo(() => articles.filter((item) => {
    const matchText = (item.title + " " + item.excerpt + " " + item.category).toLowerCase().includes(query.toLowerCase().trim());
    return matchText && (category === "all" || item.categorySlugs.includes(category));
  }), [query, category]);
  const featured = articles.filter((item) => item.featured);

  return (
    <div style={{ background: "oklch(0.08 0 0)" }}>
      <section className="relative overflow-hidden py-20 md:py-28" style={{ background: "#070707" }}>
        <div className="absolute inset-0 opacity-20"><img src="/images/resources/adoption-editorial.jpg" alt="" className="h-full w-full object-cover" fetchPriority="high" /></div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(3,3,3,.98), rgba(3,3,3,.84) 55%, rgba(3,3,3,.48))" }} />
        <div className="container relative z-10">
          <p className="section-label">Mr. Black APL Knowledge Centre</p><div className="gold-line" />
          <div className="max-w-3xl">
            <h1 className="mt-3 text-5xl font-black leading-tight text-white md:text-7xl" style={{ fontFamily: "'Playfair Display', serif" }}>Learn. Care. <span style={{ color: gold }}>Advocate.</span></h1>
            <h2 className="mt-5 text-xl font-semibold text-white md:text-2xl">A resource for every animal advocate.</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg" style={{ color: text }}>{description}</p>
            <EditorialNotice />
            <a href="#resource-categories" className="btn-gold mt-7 inline-flex items-center gap-2">Explore Resources <ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section id="resource-categories" className="py-16 md:py-20">
        <div className="container">
          <div className="mb-9"><p className="section-label">Explore by topic</p><div className="gold-line" /><h2 className="mt-3 text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Resources for every <span style={{ color: gold }}>step</span></h2></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resourceCategories.map((item) => (
              <Link key={item.slug} href={"/resources/category/" + item.slug} className="apl-card group block h-full overflow-hidden transition-colors hover:border-amber-500/40">
                <div aria-label={"Explore " + item.title}>
                  {item.image ? <Cover image={item.image} alt={item.alt} title={item.title} compact /> : <Cover image="" alt="" title="Our Story & History" compact />}
                  <div className="p-5">
                    <div className="mb-3 flex items-center gap-3"><CategoryIcon name={item.icon} /><h3 className="text-lg font-bold leading-snug text-white" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h3></div>
                    <p className="mb-4 text-sm leading-relaxed" style={{ color: muted }}>{item.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: gold }}>Explore <ArrowRight size={15} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: "#0d0d0d" }}>
        <div className="container">
          <div className="mb-8"><p className="section-label">Editor's selection</p><div className="gold-line" /><h2 className="mt-3 text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Featured <span style={{ color: gold }}>articles</span></h2></div>
          <div className="grid gap-6 lg:grid-cols-3">{featured.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
        </div>
      </section>

      <section id="latest-resources" className="py-16 md:py-20">
        <div className="container">
          <div className="mb-8"><p className="section-label">Browse the library</p><div className="gold-line" /><h2 className="mt-3 text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Latest <span style={{ color: gold }}>resources</span></h2></div>
          <SearchAndFilter query={query} setQuery={setQuery} category={category} setCategory={setCategory} />
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
          {filtered.length === 0 && <p className="py-12 text-center" style={{ color: muted }}>No resources match that search. Try another term or category.</p>}
        </div>
      </section>

      <CommunityCTA />
    </div>
  );
}

function CommunityCTA() {
  return (
    <section className="py-16 md:py-20" style={{ background: "linear-gradient(130deg,#17120b,#090909 68%)", borderTop: "1px solid rgba(228,144,0,.22)" }}>
      <div className="container grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-3xl"><p className="section-label">Join the community</p><div className="gold-line" /><h2 className="mt-3 text-3xl font-bold text-white md:text-4xl" style={{ fontFamily: "'Playfair Display', serif" }}>Every action makes a difference.</h2><p className="mt-4 leading-relaxed" style={{ color: text }}>Whether you want to adopt, volunteer, foster, support a rescue or learn more about animal welfare, there is a place for you in our mission.</p></div>
        <div className="flex flex-wrap gap-3"><Link href="/adoption" className="btn-gold">Adopt</Link><Link href="/volunteer" className="btn-outline-gold">Volunteer</Link><Link href="/donate" className="btn-outline-gold">Donate</Link></div>
      </div>
    </section>
  );
}

export function ResourceCategoryPage({ slug }: { slug: string }) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(slug);
  const category = getCategory(slug);
  const description = category?.description || "Browse guidance and resources from Mr. Black APL.";
  useResourceSEO(category?.title || "Resources", description, "/resources/category/" + slug, category?.image || undefined);
  if (!category) return <NotFoundResource />;
  const filtered = articles.filter((article) =>
    article.categorySlugs.includes(category.slug) &&
    (article.title + " " + article.excerpt).toLowerCase().includes(query.toLowerCase().trim())
  );
  return (
    <div style={{ background: "oklch(0.08 0 0)" }}>
      <section className="py-14 md:py-20" style={{ background: "#0b0b0b" }}>
        <div className="container">
          <Link href="/resources" className="mb-7 inline-flex items-center gap-2 text-sm" style={{ color: gold }}><ArrowLeft size={15} /> All resources</Link>
          <div className="grid items-center gap-8 md:grid-cols-[1fr_.9fr]">
            <div><p className="section-label">{category.title}</p><div className="gold-line" /><h1 className="mt-3 text-4xl font-black leading-tight text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{category.title}</h1><p className="mt-4 max-w-xl leading-relaxed" style={{ color: text }}>{description}</p></div>
            <div>{category.image ? <Cover image={category.image} alt={category.alt} title={category.title} /> : <Cover image="" alt="" title={category.title} />}{category.image && <EditorialNotice />}</div>
          </div>
        </div>
      </section>
      {slug === "volunteer-academy" && <AcademyPaths />}
      <section className="py-14"><div className="container"><div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="section-label">Browse this topic</p><h2 className="mt-2 text-2xl font-bold text-white md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>Guides and <span style={{ color: gold }}>articles</span></h2></div><label className="flex min-h-12 max-w-md flex-1 items-center gap-3 rounded border px-3 sm:flex-none" style={{ borderColor: "oklch(1 0 0 / 14%)", background: "#111" }}><Search size={18} color={gold} /><span className="sr-only">Search in {category.title}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this category" className="w-full bg-transparent text-white outline-none" /></label></div>
        {slug === "volunteer-academy" && <div className="mb-7 flex flex-wrap items-center gap-3"><label htmlFor="academy-category" className="text-sm" style={{ color: muted }}>Also browse by topic</label><select id="academy-category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="rounded border bg-black px-3 py-2 text-white" style={{ borderColor: "oklch(1 0 0 / 14%)" }}>{resourceCategories.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select>{categoryFilter !== slug && <Link href={"/resources/category/" + categoryFilter} className="text-sm font-semibold" style={{ color: gold }}>Open selected category <ArrowRight size={14} className="inline" /></Link>}</div>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
        {filtered.length === 0 && <p className="py-12 text-center" style={{ color: muted }}>No resources match that search.</p>}
      </div></section>
      <CommunityCTA />
    </div>
  );
}

function AcademyPaths() {
  return <section className="py-12" style={{ background: "#0d0d0d" }}><div className="container"><div className="mb-7"><p className="section-label">Learn at your own pace</p><h2 className="mt-2 text-2xl font-bold text-white md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>Volunteer <span style={{ color: gold }}>learning paths</span></h2><p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: muted }}>These open learning resources can grow over time. They do not require an account and do not issue certificates or record training completion.</p></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{academyPaths.map((path, index) => <Link key={path.slug} href={"/resources/academy/" + path.slug} className="apl-card block h-full p-5"><span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" style={{ background: "rgba(228,144,0,.12)", color: gold }}>{String(index + 1).padStart(2, "0")}</span><h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>{path.title}</h3><p className="mt-2 text-sm leading-relaxed" style={{ color: muted }}>{path.description}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: gold }}>Open learning path <ArrowRight size={14} /></span></Link>)}</div></div></section>;
}

export function AcademyPathPage({ slug }: { slug: string }) {
  const path = academyPaths.find((item) => item.slug === slug);
  const description = path?.description || "Volunteer learning resources from Mr. Black APL.";
  useResourceSEO(path?.title || "Volunteer Academy", description, "/resources/academy/" + slug);
  if (!path) return <NotFoundResource />;
  return <div className="min-h-[55vh] py-14" style={{ background: "oklch(0.08 0 0)" }}><div className="container max-w-4xl"><Link href="/resources/category/volunteer-academy" className="inline-flex items-center gap-2 text-sm" style={{ color: gold }}><ArrowLeft size={15} /> Volunteer Academy</Link><article className="mt-8"><p className="section-label">Volunteer learning path</p><div className="gold-line" /><h1 className="mt-3 text-4xl font-black text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{path.title}</h1><p className="mt-4 max-w-3xl text-lg leading-relaxed" style={{ color: text }}>{path.description}</p><div className="mt-9 rounded border p-6 md:p-8" style={{ borderColor: "oklch(1 0 0 / 10%)", background: "#101010" }}><h2 className="text-xl font-bold text-white">Topics in this path</h2><ul className="mt-5 space-y-4">{path.topics.map((topic) => <li key={topic} className="flex gap-3 leading-relaxed" style={{ color: text }}><span aria-hidden="true" style={{ color: gold }}>◆</span>{topic}</li>)}</ul><p className="mt-6 border-t pt-5 text-sm leading-relaxed" style={{ borderColor: "oklch(1 0 0 / 10%)", color: muted }}>This learning outline is a starting point for discussion and self-study. Follow current Mr. Black APL guidance for any active volunteer assignment, and refer veterinary, legal or urgent safety questions to qualified professionals.</p></div><Link href="/resources/county-coordinator-guide" className="btn-outline-gold mt-7 inline-flex items-center gap-2">Read a practical volunteer guide <ArrowRight size={15} /></Link></article></div></div>;
}

function NotFoundResource() {
  return <div className="container py-24 text-center" style={{ background: "oklch(0.08 0 0)" }}><h1 className="text-3xl font-bold text-white">Resource not found</h1><p className="mt-3" style={{ color: muted }}>The requested page may have moved.</p><Link href="/resources" className="btn-gold mt-6 inline-flex">Browse Resources</Link></div>;
}

export function ResourceArticlePage({ slug }: { slug: string }) {
  const article = getArticle(slug);
  const description = article?.excerpt || "Educational resources from Mr. Black APL.";
  const canonical = "/resources/" + slug;
  const schema = article ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: "https://mrblackapl.co.ke" + canonical,
    image: article.image ? "https://mrblackapl.co.ke" + article.image : "https://mrblackapl.co.ke/logo.png",
    publisher: { "@type": "Organization", name: "Mr. Black Animal Protection League", url: "https://mrblackapl.co.ke/" },
    author: { "@type": "Organization", name: "Mr. Black Animal Protection League" },
  } : undefined;
  useResourceSEO(article?.title || "Resource not found", description, canonical, article?.image || undefined, schema);
  const [shareMessage, setShareMessage] = useState("");
  if (!article) return <NotFoundResource />;
  const related = article.related.map(getArticle).filter((item): item is ResourceArticle => Boolean(item));
  const canonicalUrl = "https://mrblackapl.co.ke" + canonical;
  async function share() {
    try {
      const shareApi = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
      if (shareApi.share) await shareApi.share({ title: article.title, text: article.excerpt, url: canonicalUrl });
      else { await navigator.clipboard.writeText(canonicalUrl); setShareMessage("Link copied."); }
    } catch { setShareMessage("Share cancelled or unavailable."); }
  }
  return (
    <div style={{ background: "oklch(0.08 0 0)" }}>
      <section className="py-10 md:py-14"><div className="container max-w-5xl"><Link href="/resources" className="inline-flex items-center gap-2 text-sm" style={{ color: gold }}><ArrowLeft size={15} /> All resources</Link><div className="mt-7">{article.image ? <><Cover image={article.image} alt={article.imageAlt} title={article.title} /><EditorialNotice /></> : <Cover image="" alt="" title={article.title} />}</div><header className="mx-auto mt-9 max-w-3xl"><Link href={"/resources/category/" + (resourceCategories.find((category) => category.title === article.category)?.slug || "league-resources")} className="text-xs font-semibold uppercase tracking-widest" style={{ color: gold }}>{article.category}</Link><h1 className="mt-3 text-4xl font-black leading-tight text-white md:text-5xl" style={{ fontFamily: "'Playfair Display', serif" }}>{article.title}</h1><p className="mt-4 text-lg leading-relaxed" style={{ color: text }}>{article.excerpt}</p><div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b pb-5 text-sm" style={{ borderColor: "oklch(1 0 0 / 10%)", color: muted }}><span className="inline-flex items-center gap-2"><CalendarDays size={15} color={gold} /><time dateTime={article.date}>{formatDate(article.date)}</time></span><div className="flex items-center gap-3"><button onClick={share} className="inline-flex items-center gap-2 rounded border px-3 py-2 font-semibold text-white" style={{ borderColor: "oklch(1 0 0 / 16%)" }}><Share2 size={15} color={gold} /> Share</button>{shareMessage && <span role="status" className="text-xs">{shareMessage}</span>}</div></div></header>
        <article className="mx-auto mt-8 max-w-3xl space-y-9">{article.blocks.map((block) => <section key={block.heading}><h2 className="mb-3 text-2xl font-bold text-white md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>{block.heading}</h2>{(block.paragraphs ?? []).map((paragraph, index) => <p key={index} className="mb-4 text-base leading-8" style={{ color: text }}>{paragraph}</p>)}{block.bullets && <ul className="my-5 space-y-3 pl-1">{block.bullets.map((bullet) => <li key={bullet} className="flex gap-3 leading-relaxed" style={{ color: text }}><span aria-hidden="true" style={{ color: gold }}>•</span><span>{bullet}</span></li>)}</ul>}{block.note && <p className="rounded border-l-2 px-4 py-3 text-sm leading-relaxed" style={{ borderColor: gold, background: "rgba(228,144,0,.06)", color: "#d4c6ad" }}>{block.note}</p>}</section>)}</article>
        <div className="mx-auto mt-10 max-w-3xl rounded border p-5 md:p-6" style={{ borderColor: "rgba(228,144,0,.28)", background: "rgba(228,144,0,.05)" }}><p className="font-semibold text-white">Take the next step</p><Link href={article.cta.href} className="mt-3 inline-flex items-center gap-2 font-semibold" style={{ color: gold }}>{article.cta.label} <ArrowRight size={15} /></Link></div>
      </div></section>
      {related.length > 0 && <section className="py-14" style={{ background: "#0d0d0d" }}><div className="container"><h2 className="mb-7 text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Related resources</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <ArticleCard key={item.slug} article={item} />)}</div></div></section>}
      <CommunityCTA />
    </div>
  );
}

export function ResourceCategoryRoute() {
  const [, params] = useRoute("/resources/category/:slug");
  return <ResourceCategoryPage slug={params.slug || ""} />;
}

export function ResourceArticleRoute() {
  const [, params] = useRoute("/resources/:slug");
  return <ResourceArticlePage slug={params.slug || ""} />;
}

export function AcademyPathRoute() {
  const [, params] = useRoute("/resources/academy/:academySlug");
  return <AcademyPathPage slug={params.academySlug || ""} />;
}

