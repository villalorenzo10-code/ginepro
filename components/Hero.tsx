"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cta from "./Cta";
import { images } from "@/data/images";
import { easeOut } from "@/lib/motion";

function FadeUp({ delay, children, className = "" }: { delay: number; children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: easeOut }}>
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(content.current, {
        yPercent: 16, opacity: 0, ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, section);
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="home" ref={section} className="relative h-screen min-h-[640px] overflow-hidden bg-nero">
      <motion.div className="absolute inset-0"
        initial={reduce ? false : { scale: 1.18 }} animate={{ scale: 1 }}
        transition={{ duration: 2.8, ease: easeOut }}>
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-nero/55" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-nero to-transparent" />

      <div ref={content} className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <FadeUp delay={0.2}>
          <p className="mb-6 text-[0.7rem] uppercase tracking-[0.5em] text-oro">Trastevere — Roma</p>
        </FadeUp>

        <h1 aria-label="Ginepro. Il gusto autentico di Roma">
          <span aria-hidden className="flex justify-center font-serif text-[clamp(3.6rem,17vw,14rem)] font-light leading-[0.9] tracking-[0.06em] text-avorio">
            {"GINEPRO".split("").map((l, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
                <motion.span className="inline-block"
                  initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }}
                  transition={{ duration: 1.3, delay: 0.4 + i * 0.08, ease: easeOut }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <FadeUp delay={1.3}>
          <p className="mt-8 text-[0.78rem] uppercase tracking-[0.42em] text-avorio">Il gusto autentico di Roma</p>
        </FadeUp>
        <FadeUp delay={1.5}>
          <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-avorio/80 md:text-lg">
            Tradizione italiana, ingredienti selezionati e il piacere di stare insieme, nel cuore di Trastevere.
          </p>
        </FadeUp>
        <FadeUp delay={1.7} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Cta href="#menu" variant="ghost">Scopri il menu</Cta>
          <Cta href="#prenota">Prenota un tavolo</Cta>
        </FadeUp>
      </div>

      <a href="#cucina" aria-label="Scorri verso il basso"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] uppercase tracking-[0.4em] text-avorio/70">
        Scorri
        <span className="block h-12 w-px overflow-hidden bg-avorio/20">
          <span className="scroll-line block h-full w-full bg-oro" />
        </span>
      </a>
    </section>
  );
}
