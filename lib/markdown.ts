import { marked } from "marked";
import { sanitizeGuideHtml } from "@/lib/sanitize";
import { slugify } from "@/lib/guide-schema";

marked.setOptions({
  gfm: true,
  breaks: false,
  async: false,
});

function addEditorialSections(html: string) {
  const sections = html.split(/(?=<h2\b)/i);

  if (sections.length === 1) {
    return `<section class="guide-section guide-section--single">${html}</section>`;
  }

  const [introduction, ...contentSections] = sections;
  const introductionCard = introduction.trim()
    ? `<div class="guide-intro">${introduction}</div>`
    : "";

  return introductionCard + contentSections
    .map((section) => `<section class="guide-section">${section}</section>`)
    .join("");
}

export function markdownToSafeHtml(markdown: string) {
  const html = marked.parse(markdown, { async: false, gfm: true, breaks: false }) as string;
  return addEditorialSections(sanitizeGuideHtml(html));
}

export function markdownToBlogHtml(markdown: string) {
  const headings: { id: string; title: string }[] = [];
  const seen = new Map<string, number>();
  const html = markdownToSafeHtml(markdown)
    .replace(/<h1>/gi, "<h2>").replace(/<\/h1>/gi, "</h2>")
    .replace(/<h2>(.*?)<\/h2>/gis, (_match, inner: string) => {
      const title = inner.replace(/<[^>]*>/g, "")
        .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      const base = slugify(title) || "seccion";
      const count = seen.get(base) ?? 0;
      seen.set(base, count + 1);
      const id = count ? `${base}-${count + 1}` : base;
      headings.push({ id, title });
      return `<h2 id="${id}">${inner}</h2>`;
    });
  return { html, headings };
}
