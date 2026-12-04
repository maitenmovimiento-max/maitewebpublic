import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuideCard } from "@/components/guide-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { listPublishedGuides } from "@/lib/guides";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog de embarazo, postparto y maternidad",
  description: "Artículos de MaitenMovimiento sobre ejercicio en el embarazo, recuperación posparto y maternidad. Ideas claras para cada etapa.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria } = await searchParams;
  const allArticles = await listPublishedGuides();
  const categories = [...new Set(allArticles.map((article) => article.category))];
  const articles = categoria ? allArticles.filter((article) => article.category === categoria) : allArticles;

  return (
    <>
      <SiteHeader />
      <main>
        <section className="blog-hero">
          <div className="shell blog-hero__grid">
            <div>
              <p className="eyebrow">Blog MaitenMovimiento</p>
              <h1>Preguntas reales.<br /><em>Respuestas para tu etapa.</em></h1>
              <p>Movimiento, embarazo y maternidad explicados con claridad, sin fórmulas rígidas ni exigencias imposibles.</p>
            </div>
            <div className="blog-hero__note">
              <span>01 / Leer con calma</span>
              <p>Encuentra una idea útil para hoy. Cada artículo tiene un espacio para seguir profundizando a tu ritmo.</p>
              <Link href="#articulos">Explorar artículos <ArrowRight size={17} /></Link>
            </div>
          </div>
        </section>
        <section className="section blog-index" id="articulos">
          <div className="shell">
            <div className="section-heading section-heading--split">
              <div><p className="eyebrow">Biblioteca editorial</p><h2>Lecturas para <em>acompañarte.</em></h2></div>
              <p>Elige el tema que necesitas y vuelve cuando quieras. Los artículos se mantienen en el mismo enlace cuando se actualizan.</p>
            </div>
            {categories.length > 1 && (
              <nav className="guides-toolbar" aria-label="Filtrar artículos por categoría">
                <Link className={`filter-chip${!categoria ? " filter-chip--active" : ""}`} href="/blog#articulos">Todos</Link>
                {categories.map((category) => (
                  <Link className={`filter-chip${categoria === category ? " filter-chip--active" : ""}`} href={`/blog?categoria=${encodeURIComponent(category)}#articulos`} key={category}>{category}</Link>
                ))}
              </nav>
            )}
            {articles.length ? (
              <div className="guides-grid blog-grid">{articles.map((article, index) => <GuideCard key={article.id} guide={article} priority={index === 0} />)}</div>
            ) : (
              <div className="empty-state"><h2>Aún no hay artículos en esta categoría</h2><p>Prueba con otro tema o vuelve al listado completo.</p><Link className="text-link" href="/blog">Ver todos los artículos <ArrowRight size={17} /></Link></div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
