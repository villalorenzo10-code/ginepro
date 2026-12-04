"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "./Reveal";
import { menu, menuNote } from "@/data/menu";
import { easeOut } from "@/lib/motion";

export default function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const cat = menu.find((c) => c.id === active)!;

  return (
    <section id="menu" className="bg-avorio py-28 text-nero lg:py-40">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <Reveal><p className="eyebrow">03 — Menu</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-serif text-5xl font-light leading-[1] md:text-7xl">Dalla cucina al tavolo</h2>
        </Reveal>

        <div role="tablist" aria-label="Categorie del menu"
          className="mt-14 flex gap-8 overflow-x-auto border-b border-nero/15 pb-px md:gap-10">
          {menu.map((c) => (
            <button key={c.id} role="tab" id={`tab-${c.id}`} aria-selected={active === c.id}
              aria-controls="menu-panel" onClick={() => setActive(c.id)}
              className={`relative shrink-0 pb-4 text-[0.72rem] uppercase tracking-[0.26em] transition-colors ${
                active === c.id ? "text-nero" : "text-nero/50 hover:text-nero"
              }`}>
              {c.label}
              {active === c.id && (
                <motion.span layoutId="menu-underline" className="absolute inset-x-0 -bottom-px h-px bg-oro" />
              )}
            </button>
          ))}
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="min-h-[320px] pt-12">
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: easeOut }}>
              {cat.intro && <p className="mb-10 max-w-xl font-serif text-2xl italic text-bosco">{cat.intro}</p>}

              {cat.items.length > 0 ? (
                <ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
                  {cat.items.map((item) => (
                    <li key={item.name} className="border-b border-nero/10 pb-8">
                      <div className="flex items-baseline justify-between gap-6">
                        <h3 className="font-serif text-3xl font-light">{item.name}</h3>
                        {item.price && <span className="font-serif text-xl text-bosco">{item.price} €</span>}
                      </div>
                      {item.description && <p className="mt-3 font-light leading-relaxed text-nero/70">{item.description}</p>}
                      {item.ingredients && (
                        <p className="mt-2 text-sm text-nero/60">Ingredienti: {item.ingredients.join(", ")}</p>
                      )}
                      {item.allergens && (
                        <p className="mt-1 text-sm text-nero/60">Allergeni: {item.allergens.join(", ")}</p>
                      )}
                      {item.note && (
                        <span className="mt-4 inline-block text-[0.64rem] uppercase tracking-[0.28em] text-oro">{item.note}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="max-w-md font-light leading-relaxed text-nero/60">
                  Le proposte di questa categoria verranno pubblicate a breve.
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-12 max-w-xl text-sm leading-relaxed text-nero/50">{menuNote}</p>
      </div>
    </section>
  );
}
