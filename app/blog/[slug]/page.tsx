import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GuideCover } from "@/components/guide-cover";
import { GuideCard } from "@/components/guide-card";
import { getGuideCover } from "@/lib/guide-covers";
import { getPublishedGuide, getPublishedGuideRedirect, listPublishedGuides } from "@/lib/guides";
import { getBlogSeo } from "@/lib/blog-seo";
import { markdownToBlogHtml } from "@/lib/markdown";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedGuide(slug);
  if (!article) return { title: "Artículo no encontrado", robots: { index: false } };

  const { title, description } = getBlogSeo(article);
  const cover = getGuideCover(article);
  return {
    title,
    description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article", title, description, url: `/blog/${article.slug}`,
      publishedTime: article.publishedAt?.toISOString(),
      modifiedTime: article.updatedAt.toISOString(),
      images: cover.coverImageUrl ? [{ url: cover.coverImageUrl, alt: cover.coverImageAlt || article.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image", title, description,
      images: cover.coverImageUrl ? [cover.coverImageUrl] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedGuide(slug);
  if (!article) {
    const redirectSlug = await getPublishedGuideRedirect(slug);
    if (redirectSlug) permanentRedirect(`/blog/${redirectSlug}`);
    notFound();
  }

  const cover = getGuideCover(article);
  const seo = getBlogSeo(article);
  const { html, headings } = markdownToBlogHtml(article.contentMarkdown);
  const articles = await listPublishedGuides();
  const related = articles.filter((item) => item.id !== article.id)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 2);
  const publishedDate = article.publishedAt
    ? new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric" }).format(article.publishedAt)
    : null;
  const updatedDate = new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric" }).format(article.updatedAt);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://maitenmovimiento.cl";
  const image = cover.coverImageUrl ? new URL(cover.coverImageUrl, siteUrl).toString() : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: seo.description,
    mainEntityOfPage: new URL(`/blog/${article.slug}`, siteUrl).toString(),
    ...(image ? { image } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt.toISOString() } : {}),
    dateModified: article.updatedAt.toISOString(),
    author: { "@type": "Organization", name: "MaitenMovimiento", url: siteUrl },
    publisher: { "@type": "Organization", name: "MaitenMovimiento", url: siteUrl },
  };
  const isPregnancy = article.category.toLowerCase().includes("embarazo");

  return (
    <>
      <SiteHeader />
      <main>
        <article className="blog-article">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
          <header className="article-hero blog-article__hero">
            <div className="shell">
              <nav className="breadcrumbs" aria-label="Migas de pan"><Link href="/">Inicio</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{article.category}</span></nav>
              <div className="article-hero__grid">
                <div>
                  <p className="eyebrow">{article.category}</p>
                  <h1>{article.title}</h1>
                  <p className="article-hero__excerpt">{article.excerpt}</p>
                  <div className="article-meta">
                    <span>Por <Link href="/#sobre-maite">MaitenMovimiento</Link></span>
                    <span><Clock3 size={16} /> {article.readTime} min</span>
                    {publishedDate && <span><CalendarDays size={16} /> {publishedDate}</span>}
                    {updatedDate !== publishedDate && <span>Actualizado: {updatedDate}</span>}
                  </div>
                </div>
                <figure className="article-cover blog-article__cover">
                  {cover.coverImageUrl ? <GuideCover src={cover.coverImageUrl} alt={cover.coverImageAlt || ""} priority /> : <span className="article-cover__letter" aria-hidden="true">M</span>}
                  {cover.coverImageUrl && <figcaption>Imagen ilustrativa</figcaption>}
                </figure>
              </div>
            </div>
          </header>
          <div className="article-body-wrap blog-article__body">
            <aside className="article-aside blog-article__aside">
              <p>Blog MaitenMovimiento</p>
              <Link href="/blog"><ArrowLeft size={16} /> Todos los artículos</Link>
              {headings.length > 1 && <nav aria-label="En este artículo"><strong>En este artículo</strong>{headings.map((heading) => <a href={`#${heading.id}`} key={heading.id}>{heading.title}</a>)}</nav>}
            </aside>
            <div>
              {headings.length > 1 && <details className="blog-article__mobile-toc"><summary>En este artículo</summary><nav aria-label="Secciones del artículo">{headings.map((heading) => <a href={`#${heading.id}`} key={heading.id}>{heading.title}</a>)}</nav></details>}
              <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
              <p className="medical-note"><strong>Nota de cuidado:</strong> este contenido es educativo y no reemplaza la evaluación ni las indicaciones de tu profesional de salud.</p>
              <div className="blog-article__cta">
                <p className="eyebrow">Un paso a tu ritmo</p>
                <h2>{isPregnancy ? "Tu movimiento puede adaptarse a cada etapa." : "Tu proceso merece un plan propio."}</h2>
                <p>{isPregnancy ? "Conoce el programa prenatal y encuentra sesiones pensadas para acompañarte desde casa." : "Cuéntanos qué necesitas hoy y conversemos sobre un acompañamiento que se ajuste a ti."}</p>
                <Link className="button" href={isPregnancy ? "https://curso.maitenmovimiento.cl" : "/#contacto"}>{isPregnancy ? "Conocer el curso" : "Conversemos"} <ArrowRight size={17} /></Link>
              </div>
            </div>
          </div>
        </article>
        {related.length > 0 && (
          <section className="section blog-related">
            <div className="shell">
              <div className="section-heading section-heading--split">
                <div><p className="eyebrow">Sigue explorando</p><h2>Más ideas para <em>tu momento.</em></h2></div>
                <Link className="text-link" href="/blog">Ver todo el blog <ArrowRight size={17} /></Link>
              </div>
              <div className="guides-grid blog-related__grid">
                {related.map((item) => <GuideCard key={item.id} guide={item} />)}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
