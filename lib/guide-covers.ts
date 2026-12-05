import type { Guide } from "@/db/schema";

type GuideCover = Pick<Guide, "coverImageUrl" | "coverImageAlt">;

const publishedGuideCovers: Record<string, GuideCover> = {
  "cuidar-tu-alimentacion-en-el-posparto": {
    coverImageUrl: "/images/guias/foto-alimentacion-posparto.webp",
    coverImageAlt: "Madre en el posparto prepara una comida y agua mientras su bebé descansa cerca",
  },
  "volver-a-conectarte-contigo-en-la-maternidad": {
    coverImageUrl: "/images/guias/foto-conexion-maternidad.webp",
    coverImageAlt: "Madre toma un momento de calma junto a una ventana con su libreta mientras el bebé duerme",
  },
  "adaptar-el-entrenamiento-segun-tu-energia": {
    coverImageUrl: "/images/guias/foto-energia-entrenamiento.webp",
    coverImageAlt: "Mujer embarazada hace una pausa para beber agua durante una sesión de movimiento en casa",
  },
  "entrenamiento-mes-a-mes": {
    coverImageUrl: "/images/guias/foto-entrenamiento-mes-a-mes.webp",
    coverImageAlt: "Mujer embarazada realiza un movimiento suave junto a un calendario de entrenamiento",
  },
  "movilidad-suave-al-final-del-dia": {
    coverImageUrl: "/images/guias/foto-movilidad-final-del-dia.webp",
    coverImageAlt: "Mujer embarazada se mueve suavemente en casa con luz de atardecer",
  },
  "empezar-a-moverte-a-los-7-meses-de-embarazo": {
    coverImageUrl: "/images/guias/foto-moverse-7-meses.webp",
    coverImageAlt: "Mujer en el tercer trimestre camina a ritmo tranquilo por un sendero arbolado",
  },
  "hasta-cuanto-peso-puedo-levantar-durante-el-embarazo": {
    coverImageUrl: "/images/guias/foto-carga-embarazo.webp",
    coverImageAlt: "Mujer embarazada evalúa una bolsa de compras antes de levantarla",
  },
  "mover-el-cuerpo-en-el-embarazo-una-forma-realista-de-empezar": {
    coverImageUrl: "/images/guias/foto-empezar-moverse-embarazo.webp",
    coverImageAlt: "Mujer embarazada prepara sus zapatillas y una colchoneta para comenzar a moverse",
  },
  "adaptar-ejercicio-embarazo": {
    coverImageUrl: "/images/guias/foto-adaptar-ejercicio-embarazo.webp",
    coverImageAlt: "Mujer embarazada conversa con una entrenadora sobre una adaptación de ejercicio",
  },
  "entrenar-con-peso-en-el-embarazo": {
    coverImageUrl: "/images/guias/foto-fuerza-embarazo.webp",
    coverImageAlt: "Mujer embarazada practica fuerza con mancuernas ligeras bajo supervisión",
  },
};

export function getGuideCover(guide: Guide): GuideCover {
  return publishedGuideCovers[guide.slug] ?? {
    coverImageUrl: guide.coverImageUrl,
    coverImageAlt: guide.coverImageAlt,
  };
}
