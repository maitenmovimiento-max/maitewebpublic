import type { Guide } from "@/db/schema";

const descriptions: Record<string, string> = {
  "cuidar-tu-alimentacion-en-el-posparto": "Alimentación en el posparto sin dietas rígidas: ideas para cuidar tu energía y recuperación con una mirada realista.",
  "volver-a-conectarte-contigo-en-la-maternidad": "Ideas para recuperar momentos propios y conectar contigo durante la maternidad, sin exigirte volver a ser quien eras antes.",
  "adaptar-el-entrenamiento-segun-tu-energia": "Aprende a ajustar tu entrenamiento a la energía, el tiempo y las necesidades de cada día sin abandonar el movimiento.",
  "entrenamiento-mes-a-mes": "Cómo organizar el entrenamiento durante el embarazo mes a mes y adaptar tu movimiento a cada etapa sin seguir rutinas rígidas.",
  "movilidad-suave-al-final-del-dia": "Una práctica breve de movilidad suave para cerrar el día, observar tu cuerpo y moverte sin convertirlo en otra exigencia.",
  "empezar-a-moverte-a-los-7-meses-de-embarazo": "¿Quieres empezar a moverte a los siete meses de embarazo? Una guía para decidir el primer paso según tu contexto y tu energía.",
  "hasta-cuanto-peso-puedo-levantar-durante-el-embarazo": "El peso que puedes levantar durante el embarazo no se resume en una cifra: conoce los factores que ayudan a adaptar tu entrenamiento.",
  "mover-el-cuerpo-en-el-embarazo-una-forma-realista-de-empezar": "Una forma gradual de empezar a moverte durante el embarazo, con ajustes según tu experiencia, energía e indicaciones de salud.",
  "adaptar-ejercicio-embarazo": "¿Hay que dejar un ejercicio durante el embarazo? Revisa cómo valorar el movimiento y buscar adaptaciones según tu situación.",
  "entrenar-con-peso-en-el-embarazo": "Entrenar fuerza durante el embarazo requiere contexto y adaptación. Explora qué considerar antes de seguir una rutina con peso.",
};

export function getBlogSeo(guide: Guide) {
  return {
    title: guide.seoTitle || guide.title,
    description: guide.seoDescription || descriptions[guide.slug] || guide.excerpt,
  };
}
