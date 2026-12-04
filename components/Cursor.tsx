"use client";
import { useEffect, useRef, useState } from "react";

const KEY = "ginepro-cursor";

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const root = document.documentElement;
    if (localStorage.getItem(KEY) !== "off") root.classList.add("custom-cursor");

    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement | null;
      ref.current?.classList.toggle("is-hover", !!t?.closest("a, button, [data-cursor]"));
    };
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      root.classList.remove("custom-cursor");
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-dot" />;
}

export function CursorToggle() {
  const [show, setShow] = useState(false);
  const [on, setOn] = useState(true);

  useEffect(() => {
    setShow(window.matchMedia("(pointer: fine)").matches);
    setOn(localStorage.getItem(KEY) !== "off");
  }, []);

  if (!show) return null;
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        const next = !on;
        setOn(next);
        localStorage.setItem(KEY, next ? "on" : "off");
        document.documentElement.classList.toggle("custom-cursor", next);
      }}
      className="text-[0.68rem] uppercase tracking-[0.28em] text-avorio/60 transition-colors hover:text-oro"
    >
      Cursore personalizzato: {on ? "attivo" : "disattivato"}
    </button>
  );
}
