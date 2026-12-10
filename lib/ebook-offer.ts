const WHATSAPP_NUMBER = "56987572067";

export const EBOOK_PRICE_REGULAR = 25_000;
export const EBOOK_PRICE_OFFER = 14_690;

export function formatClp(amount: number): string {
  return `$${new Intl.NumberFormat("es-CL").format(amount)}`;
}

export function getEbookSavings(regular = EBOOK_PRICE_REGULAR, offer = EBOOK_PRICE_OFFER) {
  const amount = Math.max(regular - offer, 0);
  const percent = regular > 0 ? Math.round((amount / regular) * 100) : 0;
  return { amount, percent };
}

export function getEbookWhatsappUrl(offer = EBOOK_PRICE_OFFER): string {
  const message = `Hola Maite, quiero comprar el ebook Estimular y conectar + 3 bonus a ${formatClp(offer)}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type EbookPiece = {
  label: string;
  title: string;
  detail: string;
  pages: number;
  image: string;
  alt: string;
};

export const EBOOK_MAIN: EbookPiece = {
  label: "Ebook",
  title: "Estimular y conectar durante el primer año",
  detail: "Guía mes a mes desde el nacimiento hasta los 12 meses, cinco formas de acompañar y un semáforo para saber cuándo pausar y consultar.",
  pages: 21,
  image: "/images/ebook-estimular-y-conectar.webp",
  alt: "Portada del ebook Estimular y conectar: un bebé juega boca abajo sobre una mantita lavanda mientras su mamá le acerca un sonajero",
};

export const EBOOK_BONUSES: EbookPiece[] = [
  {
    label: "Bonus 01",
    title: "Registro de momentos favoritos y nuevas habilidades",
    detail: "Una bitácora para escribir, dibujar o guardar lo que vive tu bebé cada mes.",
    pages: 14,
    image: "/images/ebook-bonus-01-registro.webp",
    alt: "Portada del bonus Registro de momentos favoritos: un cuaderno abierto con la mano de un bebé, fotos y un calcetín tejido",
  },
  {
    label: "Bonus 02",
    title: "50 canciones, rimas y frases para hablarle al bebé",
    detail: "Textos originales, cortos y repetibles para la muda, el baño o la hora de dormir.",
    pages: 7,
    image: "/images/ebook-bonus-02-rimas.webp",
    alt: "Portada del bonus 50 canciones, rimas y frases: una mamá le canta a su bebé, que la mira sonriendo",
  },
  {
    label: "Bonus 03",
    title: "Plan de 10 minutos de conexión",
    detail: "Un plan B para días con poco tiempo: no necesitas una actividad perfecta, sino un momento posible.",
    pages: 4,
    image: "/images/ebook-bonus-03-plan.webp",
    alt: "Portada del bonus Plan de 10 minutos de conexión: una mamá sentada en la cama con su bebé en brazos",
  },
];

export const EBOOK_TOTAL_PAGES = [EBOOK_MAIN, ...EBOOK_BONUSES].reduce((total, piece) => total + piece.pages, 0);
