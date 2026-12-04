import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("la portada presenta la propuesta y el blog", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tu cuerpo cambia");
  await expect(page.getByRole("link", { name: /explorar el blog/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /una pregunta puede abrir/i })).toBeVisible();
});

test("el blog carga, conserva los enlaces antiguos y no expone borradores", async ({ page, request }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Preguntas reales");
  const legacy = await request.get("/guias", { maxRedirects: 0 });
  expect(legacy.status()).toBe(308);
  expect(legacy.headers().location).toBe("/blog");
  const oldArticle = await request.get("/guias/entrenar-con-peso-en-el-embarazo", { maxRedirects: 0 });
  expect(oldArticle.status()).toBe(308);
  expect(oldArticle.headers().location).toBe("/blog/entrenar-con-peso-en-el-embarazo");

  const draft = await page.goto("/blog/movimiento-seguro-primer-trimestre");
  expect(draft?.status()).toBe(404);
});

test("las páginas públicas no tienen violaciones críticas de accesibilidad", async ({ page }) => {
  for (const path of ["/", "/blog"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((violation) => violation.impact === "critical")).toEqual([]);
  }
});

test("el perímetro administrativo rechaza solicitudes no autorizadas", async ({ page, request }) => {
  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: /panel maiten/i })).toBeVisible();
  const unauthorized = await request.get("/api/admin/guides");
  expect(unauthorized.status()).toBe(401);
  const crossOrigin = await request.post("/api/admin/login", {
    headers: { origin: "https://sitio-malicioso.test" },
    data: { password: "incorrecta" },
  });
  expect(crossOrigin.status()).toBe(403);
});
