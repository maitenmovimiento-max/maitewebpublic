import { describe, expect, it } from "vitest";
import { getBlogSeo } from "@/lib/blog-seo";
import { sampleGuides } from "@/lib/sample-guides";

describe("metadatos del blog", () => {
  it("respeta el texto editorial guardado en el panel", () => {
    const article = { ...sampleGuides[0], seoTitle: "Título revisado", seoDescription: "Descripción revisada." };
    expect(getBlogSeo(article)).toEqual({ title: "Título revisado", description: "Descripción revisada." });
  });

  it("usa una descripción específica cuando aún no hay una editada", () => {
    const article = { ...sampleGuides[0], slug: "entrenar-con-peso-en-el-embarazo", seoTitle: null, seoDescription: null };
    expect(getBlogSeo(article).description).toContain("Entrenar fuerza durante el embarazo");
  });
});
