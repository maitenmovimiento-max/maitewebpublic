import { describe, expect, it } from "vitest";
import { markdownToBlogHtml, markdownToSafeHtml } from "@/lib/markdown";

describe("Markdown de guías", () => {
  it("convierte estructura Markdown a HTML seguro", () => {
    const html = markdownToSafeHtml("# Título\n\n- Uno\n- Dos\n\n[Más información](https://example.com)");
    expect(html).toContain("<h1>Título</h1>");
    expect(html).toContain("<ul>");
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it("elimina HTML peligroso pegado dentro del Markdown", () => {
    const html = markdownToSafeHtml("Texto\n\n<script>alert('x')</script>\n\n[enlace](javascript:alert(1))");
    expect(html).not.toContain("<script");
    expect(html).not.toContain("javascript:");
  });

  it("organiza cada título principal en una sección editorial", () => {
    const html = markdownToSafeHtml("Introducción\n\n## Primera sección\n\nTexto uno.\n\n## Segunda sección\n\nTexto dos.");

    expect(html).toContain('<div class="guide-intro">');
    expect(html.match(/class="guide-section"/g)).toHaveLength(2);
    expect(html).toContain("<h2>Primera sección</h2>");
    expect(html).toContain("<h2>Segunda sección</h2>");
  });

  it("presenta como tarjeta una guía sin títulos de segundo nivel", () => {
    const html = markdownToSafeHtml("Una guía breve y directa.");

    expect(html).toContain('class="guide-section guide-section--single"');
  });

  it("crea un índice con anclas únicas sin permitir HTML peligroso", () => {
    const article = markdownToBlogHtml("## Movimiento & descanso\n\nTexto.\n\n## Movimiento & descanso\n\n<script>alert(1)</script>");
    expect(article.headings).toEqual([
      { id: "movimiento-descanso", title: "Movimiento & descanso" },
      { id: "movimiento-descanso-2", title: "Movimiento & descanso" },
    ]);
    expect(article.html).toContain('id="movimiento-descanso-2"');
    expect(article.html).not.toContain("<script");
  });

  it("mantiene un único título principal en la página del artículo", () => {
    const article = markdownToBlogHtml("# Un título repetido\n\n## Contexto\n\nTexto.");
    expect(article.html).not.toContain("<h1>");
    expect(article.headings[0].title).toBe("Un título repetido");
  });
});
