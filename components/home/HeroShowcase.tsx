"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from "react";
import { sitePlans } from "@/data/pricing";
import Image from "next/image";
import { m } from "framer-motion";
import { ProblemFlowTrigger } from "@/components/kairos/problem-flow/ProblemFlow";
import { MOTION_EASE } from "@/components/kairos/motion";
import styles from "./HeroShowcase.module.css";

// Ferro & Fio comes first: it is the site the intro phone lands on.
const PROJECTS = [
  { app: "Ferro & Fio", short: "Ferro & Fio", image: "/portfolio/hero/ferro.webp" },
  { app: "KRONO", short: "KRONO", image: "/portfolio/hero/krono.webp" },
  { app: "Blend Burger", short: "Blend", image: "/portfolio/hero/blend.webp" },
  { app: "Studio Riscado", short: "Riscado", image: "/portfolio/hero/riscado.webp" },
  { app: "ARARA", short: "ARARA", image: "/portfolio/hero/arara.webp" },
];

const SLIDE_MS = 4500;
const SWIPE_PX = 40;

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
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const swipeFrom = useRef<number | null>(null);

  useEffect(() => {
    if (!settled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Waits while the hero is out of sight; depends on active so a tap restarts the count.
    const timer = window.setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight * 0.6) return;
      setActive((current) => (current + 1) % PROJECTS.length);
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [settled, active]);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !tiltRef.current || !sectionRef.current) return;
    const box = sectionRef.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    tiltRef.current.style.transform = `rotateY(${x * 10}deg) rotateX(${y * -6}deg)`;
  };

  const endSwipe = (event: PointerEvent<HTMLElement>) => {
    if (swipeFrom.current === null) return;
    const moved = event.clientX - swipeFrom.current;
    swipeFrom.current = null;
    if (Math.abs(moved) < SWIPE_PX) return;
    setActive((current) => (current + (moved < 0 ? 1 : -1) + PROJECTS.length) % PROJECTS.length);
  };

  return (
    <section ref={sectionRef} className={styles.hero} style={{ "--slide": `${SLIDE_MS}ms` } as CSSProperties} data-in={visible} onPointerMove={tilt} aria-labelledby="hero-title">
      <div className={styles.sky} aria-hidden="true"><span className={styles.stars} /><span className={styles.glow} /></div>

      <m.div className={styles.copy} variants={heroGroup} initial={false} animate={visible ? "show" : "hide"}>
        <m.p className={styles.tag} variants={heroItem}><span aria-hidden="true" /> Sites, agendas e pedidos on-line</m.p>
        <h1 id="hero-title">
          <m.span variants={heroItem}>Você fecha.</m.span>
          <m.em variants={heroItem}>Seu site não.</m.em>
        </h1>
        <m.p className={styles.sub} variants={heroItem}>Receba pedidos e agendamentos até fora do expediente. <br />Site simples por RSites que atendem, agendam e vendem por você, a partir de R$&nbsp;79 + R$&nbsp;29/mês.nbsp;{sitePlans[0].upfront} + RSites que atendem, agendam e vendem por você, a partir de R$&nbsp;79 + R$&nbsp;29/mês.nbsp;{sitePlans[0].monthly}/mês.</m.p>
        <m.div className={styles.actions} variants={heroItem}>
          <ProblemFlowTrigger className={styles.primary}>Pedir orçamento <span aria-hidden="true">→</span></ProblemFlowTrigger>
          <a className={styles.secondary} href="#precos">Comparar planos</a>
        </m.div>
      </m.div>

      <div className={styles.stage} data-settled={settled}>
        <div className={styles.scene}>
          <div
            ref={tiltRef} className={styles.deck}
            onPointerDown={(event) => { swipeFrom.current = event.clientX; }}
            onPointerUp={endSwipe}
            onPointerCancel={() => { swipeFrom.current = null; }}
          >
            <div ref={phoneRef} className={styles.slot} aria-hidden="true" />
            {PROJECTS.map((item, index) => (
              <div key={item.app} className={styles.phone} data-slot={slotOf(index, active)} onClick={() => setActive(index)}>
                <Image src={item.image} alt={index === active ? `Site ${item.app} aberto no celular` : ""} fill priority unoptimized sizes="320px" draggable={false} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.tabs} role="group" aria-label="Escolher projeto">
          {PROJECTS.map((item, index) => (
            <button key={item.app} type="button" aria-pressed={index === active} aria-label={item.app} data-active={index === active} onClick={() => setActive(index)}>
              <span className={styles.bar}><i key={index === active ? active : "idle"} /></span>
              {item.short}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
