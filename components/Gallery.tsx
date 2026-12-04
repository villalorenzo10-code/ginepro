"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { gallery } from "@/data/images";

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const last = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);
  const close = useCallback(() => { setIndex(null); last.current?.focus(); }, []);

  useEffect(() => {
    if (index === null) return;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.documentElement.style.overflow = ""; };
  }, [index, go, close]);

  return (
    <section id="gallery" className="bg-nero py-28 text-avorio lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal><p className="eyebrow">04 — Gallery</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-3xl font-serif text-5xl font-light leading-[1] md:text-7xl">
            Uno sguardo <em className="text-oro">da dentro</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid auto-rows-[44vw] grid-cols-2 gap-3 md:auto-rows-[9vw] md:grid-cols-12 md:gap-4">
          {gallery.map((g, i) => (
            <button key={g.src} type="button" aria-label={`Apri: ${g.alt}`}
              onClick={(e) => { last.current = e.currentTarget; setIndex(i); }}
              className={`group relative block overflow-hidden text-left ${g.span}`}>
              <Photo src={g.src} alt={g.alt} sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 bg-gradient-to-t from-nero/85 to-transparent p-5 text-[0.68rem] uppercase tracking-[0.3em] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {g.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div data-lenis-prevent role="dialog" aria-modal="true" aria-label="Galleria fotografica"
            className="fixed inset-0 z-[100] bg-nero/95"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
            onClick={close}>
            <button ref={closeRef} type="button" onClick={close} aria-label="Chiudi"
              className="absolute right-5 top-5 z-10 p-3 text-avorio transition-colors hover:text-oro">
              <X size={26} />
            </button>
            <button type="button" aria-label="Foto precedente"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 p-3 text-avorio transition-colors hover:text-oro md:left-6">
              <ChevronLeft size={34} />
            </button>
            <button type="button" aria-label="Foto successiva"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 p-3 text-avorio transition-colors hover:text-oro md:right-6">
              <ChevronRight size={34} />
            </button>

            <AnimatePresence mode="wait">
              <motion.div key={index} className="absolute inset-x-4 inset-y-20 md:inset-x-24"
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()}>
                <Image src={gallery[index].src} alt={gallery[index].alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>

            <p className="absolute inset-x-0 bottom-6 text-center text-[0.68rem] uppercase tracking-[0.3em] text-avorio/70">
              {gallery[index].label} — {index + 1} / {gallery.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
