"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { easeInOut } from "@/lib/motion";

type Props = {
  src: string; alt: string; sizes: string;
  priority?: boolean; parallax?: boolean; zoom?: boolean;
  className?: string; // deve includere relative o absolute
};

export default function Photo({ src, alt, sizes, priority, parallax = false, zoom = true, className = "" }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!parallax || reduce || !wrap.current || !inner.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      inner.current,
      { yPercent: -7 },
      { yPercent: 7, ease: "none",
        scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } }
    );
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [parallax, reduce]);

  return (
    <motion.div
      ref={wrap}
      className={`group overflow-hidden bg-bosco ${className}`}
      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, ease: easeInOut }}
    >
      <div ref={inner} className={`absolute inset-x-0 ${parallax ? "-inset-y-[8%]" : "inset-y-0"}`}>
        <Image
          src={src} alt={alt} fill sizes={sizes} priority={priority}
          className={`object-cover transition-transform duration-[1400ms] ease-out ${zoom ? "group-hover:scale-[1.04]" : ""}`}
        />
      </div>
    </motion.div>
  );
}
