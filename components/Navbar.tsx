"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { easeOut } from "@/lib/motion";

const links = [
  ["Home", "#home"], ["La nostra cucina", "#cucina"], ["Menu", "#menu"],
  ["Gallery", "#gallery"], ["Recensioni", "#recensioni"], ["Contatti", "#contatti"],
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
          scrolled && !open ? "border-b border-avorio/10 bg-nero/75 py-3 backdrop-blur-md" : "py-6 lg:py-7"
        }`}
      >
        <nav aria-label="Principale" className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-12">
          <a href="#home" onClick={() => setOpen(false)} className="font-serif text-2xl tracking-[0.3em] text-avorio">
            GINEPRO
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="group relative text-[0.72rem] uppercase tracking-[0.24em] text-avorio/85 transition-colors hover:text-oro">
                  {label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-oro transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
            <li>
              <a href="#prenota" className="border border-oro px-6 py-2.5 text-[0.72rem] uppercase tracking-[0.24em] text-oro transition-colors duration-500 hover:bg-oro hover:text-nero">
                Prenota
              </a>
            </li>
          </ul>

          <button
            type="button" aria-label={open ? "Chiudi il menu" : "Apri il menu"} aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-[7px] lg:hidden"
          >
            <motion.span animate={open ? { y: 4, rotate: 45 } : { y: 0, rotate: 0 }} className="block h-px w-7 bg-avorio" />
            <motion.span animate={open ? { y: -4, rotate: -45 } : { y: 0, rotate: 0 }} className="block h-px w-7 bg-avorio" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col justify-center bg-nero px-8 lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.7, ease: easeOut }}
          >
            <ul className="space-y-5">
              {[...links, ["Prenota", "#prenota"] as const].map(([label, href], i) => (
                <motion.li key={href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.7, ease: easeOut }}>
                  <a href={href} onClick={() => setOpen(false)}
                    className={`font-serif text-4xl ${label === "Prenota" ? "text-oro" : "text-avorio"}`}>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mt-14 text-[0.68rem] uppercase tracking-[0.3em] text-salvia">Trastevere — Roma</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
