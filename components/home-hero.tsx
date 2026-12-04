"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

export function HomeHero() {
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const camera = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 });
  const photoY = useTransform(camera, [0, 1], [0, -48]);
  const photoScale = useTransform(camera, [0, 1], [1, 1.13]);
  const copyY = useTransform(camera, [0, 1], [0, -56]);
  return <section className="hero cinematic-home" id="inicio" ref={section}>
    <div className="shell hero__grid">
      <motion.div className="hero__copy" style={reducedMotion ? undefined : { y: copyY }}>
        <div className="hero__intro">
          <p className="eyebrow">Movimiento prenatal y postparto</p>
          <h1>Tu cuerpo cambia.<br /><em>Tu fuerza también.</em></h1>
          <p className="hero__lead">Entrenamiento prenatal y postparto adaptado a tu etapa, con seguimiento cercano para moverte con seguridad desde casa.</p>
          <div className="button-row">
            <Link className="button" href="#contacto">Agenda una evaluación <ArrowRight size={18} /></Link>
            <Link className="button button--ghost" href="/blog">Explorar el blog</Link>
          </div>
        </div>
      </motion.div>
      <div className="hero__visual">
        <div className="hero__image">
          <motion.div className="hero__photo" style={reducedMotion ? undefined : { y: photoY, scale: photoScale }}>
            <Image src="/images/maite-embarazo-sentada.jpeg" alt="Maite embarazada, sentada sobre una colchoneta junto a una pesa" fill priority sizes="(max-width: 960px) 92vw, 44vw" />
          </motion.div>
        </div>
      </div>
    </div>
    <div className="shell hero__bottom"><span>Embarazo y postparto · Online</span><span>Desliza para descubrir ↓</span></div>
  </section>;
}
