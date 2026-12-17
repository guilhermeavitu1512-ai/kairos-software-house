"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HeroShowcase from "./HeroShowcase";
import IntroParticles from "./IntroParticles";
import styles from "./IntroHero.module.css";

const PHONE_QUERY = "(max-width: 760px), (pointer: coarse)";

// Runs before hydration so skipped intros never show a black frame.
// Phones skip the intro: whoever arrives on a phone sees what KAIROS does on the first screen.

const skipScript = `try{var d=document.documentElement.dataset;if(location.hash||localStorage.getItem("kairos.intro")||matchMedia("(prefers-reduced-motion: reduce), ${PHONE_QUERY}").matches)d.introSkip="1";else d.introHold="1"}catch(e){document.documentElement.dataset.introSkip="1"}`;
const release = () => { delete document.documentElement.dataset.introHold; };

// Plays once per browser (saved in localStorage); moving between pages inside the site does not replay it either.
let played = false;

type Scene = "boot" | "word" | "logo" | "done";

export default function IntroHero() {
  const [scene, setScene] = useState<Scene>(() => (played ? "done" : "boot"));

  const root = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const running = scene !== "done";

  const finish = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    played = true;
    try { localStorage.setItem("kairos.intro", "1"); } catch { /* sem armazenamento */ }
    release();
    document.body.style.overflow = "";
    setScene("done");
  }, []);

  useEffect(() => {
    if (played || document.documentElement.dataset.introSkip) {
      release();
      const skip = window.setTimeout(() => setScene("done"), 0);
      return () => window.clearTimeout(skip);
    }
    document.body.style.overflow = "hidden";
    const at = (delay: number, run: () => void) => timers.current.push(window.setTimeout(run, delay));
    at(200, () => setScene("word"));
    at(2400, () => setScene("logo"));
    at(3800, finish);
    const pending = timers.current;
    return () => { pending.forEach(window.clearTimeout); document.body.style.overflow = ""; release(); };
  }, [finish]);

  useEffect(() => {
    if (!running) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running, finish]);

  useEffect(() => {
    if (!running) return;
    // The background layers lean away from the pointer, so the whole scene has depth.
    const onMove = (event: PointerEvent) => {
      root.current?.style.setProperty("--mx", String(event.clientX / window.innerWidth - 0.5));
      root.current?.style.setProperty("--my", String(event.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [running]);

  const heroIn = scene === "done";

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <noscript><style>{`.${styles.intro}{display:none}`}</style></noscript>
      {running && (
        <div ref={root} className={styles.intro} data-scene={scene} role="group" aria-label="Abertura KAIROS">
          <span className={styles.aurora} aria-hidden="true"><i /><i /><i /></span>
          <span className={styles.grid} aria-hidden="true" />
          <div className={styles.stage}>
            <span className={styles.rays} aria-hidden="true"><i /><i /></span>
            <span className={styles.flare} aria-hidden="true" />
            <IntroParticles mode={scene === "boot" ? "swirl" : "word"} shock={scene === "logo"} phone={phoneRef} />
            <p className={styles.name} aria-hidden="true">KAIROS</p>
          </div>
          <span className={styles.shock} aria-hidden="true"><i /><i /></span>
          <span className={styles.vignette} aria-hidden="true" />
          <button className={styles.skip} type="button" onClick={finish}>Pular intro</button>
        </div>
      )}

      <HeroShowcase phoneRef={phoneRef} visible={heroIn} settled={scene === "done"} />
    </>
  );
}
