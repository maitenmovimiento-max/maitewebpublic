import { describe, expect, it } from "vitest";
import { EBOOK_BONUSES, EBOOK_TOTAL_PAGES, formatClp, getEbookSavings, getEbookWhatsappUrl } from "@/lib/ebook-offer";

describe("oferta del ebook", () => {
  it("formatea pesos chilenos con punto de miles", () => {
    expect(formatClp(25000)).toBe("$25.000");
    expect(formatClp(19990)).toBe("$19.990");
  });

  it("calcula el ahorro entre el precio normal y el de oferta", () => {
    expect(getEbookSavings(25000, 19990)).toEqual({ amount: 5010, percent: 20 });
  });

  it("no informa ahorro negativo si la oferta supera el precio normal", () => {
    expect(getEbookSavings(10000, 12000)).toEqual({ amount: 0, percent: 0 });
  });

  it("arma el enlace de WhatsApp con el precio de oferta", () => {
    const url = new URL(getEbookWhatsappUrl(19990));
    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toContain("+ 3 bonus a $19.990");
  });

  it("incluye los 3 bonus y suma las páginas de los 4 PDF", () => {
    expect(EBOOK_BONUSES).toHaveLength(3);
    expect(EBOOK_TOTAL_PAGES).toBe(46);
  });
});
