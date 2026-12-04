import { describe, expect, it } from "vitest";
import { sampleGuides } from "@/lib/sample-guides";
import { selectHomepageGuides } from "@/lib/guides";

describe("selección de artículos para el inicio", () => {
  it("muestra artículos publicados aunque ninguno esté destacado", () => {
    const articles = sampleGuides.map((guide) => ({ ...guide, status: "published" as const, featured: false }));
    expect(selectHomepageGuides(articles, 2).map((guide) => guide.slug)).toEqual([
      articles[0].slug,
      articles[1].slug,
    ]);
  });

  it("prioriza destacados y completa los espacios con los demás", () => {
    const articles = sampleGuides.map((guide, index) => ({ ...guide, status: "published" as const, featured: index === 2 }));
    expect(selectHomepageGuides(articles, 2).map((guide) => guide.slug)).toEqual([
      articles[2].slug,
      articles[0].slug,
    ]);
  });
});
