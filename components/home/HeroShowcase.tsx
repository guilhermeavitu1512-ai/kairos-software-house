"use client";

import { useRef, type PointerEvent, type RefObject } from "react";
import { sitePlans } from "@/data/pricing";
import Image from "next/image";
import { m } from "framer-motion";
import { ProblemFlowTrigger } from "@/components/kairos/problem-flow/ProblemFlow";
import { MOTION_EASE } from "@/components/kairos/motion";
import styles from "./HeroShowcase.module.css";

// The hero shows one fixed demo (Ferro & Fio) with two others beside it; switching projects lives in the portfolio below.
const PROJECTS = [
  { app: "Ferro & Fio", short: "Ferro & Fio", image: "/portfolio/hero/ferro.webp" },
  { app: "KRONO", short: "KRONO", image: "/portfolio/hero/krono.webp" },
  { app: "Blend Burger", short: "Blend", image: "/portfolio/hero/blend.webp" },
  { app: "Studio Riscado", short: "Riscado", image: "/portfolio/hero/riscado.webp" },
  { app: "ARARA", short: "ARARA", image: "/portfolio/hero/arara.webp" },
];


// Position around the active phone: 0 center, 1 right, -1 left, 2 behind.
const slotOf = (index: number, active: number) => {
  const distance = (index - active + PROJECTS.length) % PROJECTS.length;
  if (distance === PROJECTS.length - 1) return -1;
  return Math.min(distance, 2);
};

const heroGroup = { hide: {}, show: { transition: { staggerChildren: 0.09 } } };
const heroItem = {
  hide: { opacity: 0, y: 22, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: MOTION_EASE } },
};

export default function HeroShowcase({ phoneRef, visible, settled }: { phoneRef: RefObject<HTMLDivElement | null>; visible: boolean; settled: boolean }) {
  const active = 0;
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !tiltRef.current || !sectionRef.current) return;
    const box = sectionRef.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    tiltRef.current.style.transform = `rotateY(${x * 10}deg) rotateX(${y * -6}deg)`;
  };

  return (
    <section ref={sectionRef} className={styles.hero} data-in={visible} onPointerMove={tilt} aria-labelledby="hero-title">
      <div className={styles.sky} aria-hidden="true"><span className={styles.stars} /><span className={styles.glow} /></div>

      <m.div className={styles.copy} variants={heroGroup} initial={false} animate={visible ? "show" : "hide"}>
        <m.p className={styles.tag} variants={heroItem}><span aria-hidden="true" /> Sites, agendas e pedidos on-line</m.p>
        <h1 id="hero-title">
          <m.span variants={heroItem}>Você fecha.</m.span>
          <m.em variants={heroItem}>Seu site não.</m.em>
        </h1>
        <m.p className={styles.sub} variants={heroItem}>Mostre seus serviços 24 horas por dia. Há planos com agenda ou pedidos.<br />A partir de R$&nbsp;{sitePlans[0].upfront} + R$&nbsp;{sitePlans[0].monthly}/mês.</m.p>
        <m.div className={styles.actions} variants={heroItem}>
          <ProblemFlowTrigger className={styles.primary}>Pedir orçamento <span aria-hidden="true">→</span></ProblemFlowTrigger>
          <a className={styles.secondary} href="#projetos">Ver projetos</a>
        </m.div>
      </m.div>

      <div className={styles.stage} data-settled={settled}>
        <div className={styles.scene}>
          <div ref={tiltRef} className={styles.deck}>
            <div ref={phoneRef} className={styles.slot} aria-hidden="true" />
            {PROJECTS.map((item, index) => (
              <div key={item.app} className={styles.phone} data-slot={slotOf(index, active)}>
                <Image src={item.image} alt={index === active ? `Site ${item.app} aberto no celular` : ""} fill priority unoptimized sizes="320px" draggable={false} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
