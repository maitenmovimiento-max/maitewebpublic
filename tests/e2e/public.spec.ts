import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("la portada presenta la propuesta y las guías", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tu cuerpo cambia");
  await expect(page.getByRole("link", { name: /explorar guías/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /información que te ayuda/i })).toBeVisible();
});

test("el catálogo carga y no expone guías en borrador", async ({ page }) => {
  await page.goto("/guias");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Guías");
  await expect(page.getByRole("link", { name: /leer movimiento seguro/i })).toHaveCount(0);

  const draft = await page.goto("/guias/movimiento-seguro-primer-trimestre");
  expect(draft?.status()).toBe(404);
});

test("las páginas públicas no tienen violaciones críticas de accesibilidad", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((violation) => violation.impact === "critical")).toEqual([]);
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
