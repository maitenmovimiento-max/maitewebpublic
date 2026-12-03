"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";

export function HomeHero() {
  const section = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const camera = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 });
  const photoY = useTransform(camera, [0, 1], [0, -48]);
  const photoScale = useTransform(camera, [0, 1], [1, 1.13]);
  const copyY = useTransform(camera, [0, 1], [0, -56]);
  const outlineY = useTransform(camera, [0, 1], [0, 36]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const depthX = useTransform(useSpring(pointerX, { stiffness: 90, damping: 20 }), [-1, 1], [-10, 10]);
  const depthY = useTransform(useSpring(pointerY, { stiffness: 90, damping: 20 }), [-1, 1], [-6, 6]);
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const smoothSpotX = useSpring(spotX, { stiffness: 180, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 180, damping: 24 });

  const pointerPosition = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, width: rect.width, height: rect.height };
  };
  const enterPhoto = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const { x, y } = pointerPosition(event);
    smoothSpotX.jump(x);
    smoothSpotY.jump(y);
    spotX.set(x);
    spotY.set(y);
  };
  const movePhoto = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const { x, y, width, height } = pointerPosition(event);
    pointerX.set((x / width) * 2 - 1);
    pointerY.set((y / height) * 2 - 1);
    spotX.set(x);
    spotY.set(y);
  };

  return <section className="hero cinematic-home" id="inicio" ref={section}>
    <div className="shell hero__grid">
      <motion.div className="hero__copy" style={reducedMotion ? undefined : { y: copyY }}>
        <div className="hero__intro">
          <p className="eyebrow">Movimiento prenatal &amp; postparto</p>
          <h1>Tu cuerpo cambia.<br /><em>Tu fuerza también.</em></h1>
          <p className="hero__lead">Acompañamiento profesional y humano para que vuelvas a confiar en tu cuerpo, te muevas con seguridad y vivas cada etapa con más calma.</p>
          <div className="button-row">
            <Link className="button" href="#contacto">Agenda una evaluación <ArrowRight size={18} /></Link>
            <Link className="button button--ghost" href="/guias">Explorar guías</Link>
          </div>
          <div className="trust-row" aria-label="Características del servicio">
            <span><ShieldCheck size={18} /> Movimiento adaptado</span>
            <span><Heart size={18} /> Acompañamiento cercano</span>
          </div>
        </div>
      </motion.div>
      <div className="hero__visual" onPointerEnter={enterPhoto} onPointerMove={movePhoto} onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}>
        <motion.span className="hero__outline" aria-hidden="true" style={reducedMotion ? undefined : { y: outlineY }}>MAITE</motion.span>
        <div className="hero__image">
          <motion.div className="hero__photo" style={reducedMotion ? undefined : { y: photoY, scale: photoScale }}>
            <motion.div className="hero__depth" style={reducedMotion ? undefined : { x: depthX, y: depthY }}>
              <Image src="/images/maite-embarazo-sentada.jpeg" alt="Maite embarazada, sentada sobre una colchoneta junto a una pesa" fill priority sizes="(max-width: 960px) 92vw, 44vw" />
            </motion.div>
          </motion.div>
          <motion.div className="hero__spotlight" aria-hidden="true" style={reducedMotion ? undefined : { x: smoothSpotX, y: smoothSpotY }} />
          <span className="hero__photo-index" aria-hidden="true">Maite / 01</span>
        </div>
        <div className="hero__note"><p><span>Maite en Movimiento</span><strong>Tu proceso es único.<br />Tu movimiento también.</strong></p></div>
      </div>
    </div>
    <div className="shell hero__bottom"><span>Embarazo y postparto · Online</span><span>Desliza para descubrir ↓</span></div>
  </section>;
}
