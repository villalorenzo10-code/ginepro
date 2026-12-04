import { Star } from "lucide-react";
import Reveal from "./Reveal";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";

export default function Reviews() {
  return (
    <section id="recensioni" className="bg-avorio py-28 text-nero lg:py-40">
      <div className="mx-auto max-w-[1300px] px-6 md:px-12">
        <Reveal><p className="eyebrow">05 — Recensioni</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-3xl font-serif text-5xl font-light leading-[1] md:text-7xl">
            Le parole di chi ci ha scelto
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px border-y border-nero/15 bg-nero/15 sm:grid-cols-2">
          {site.ratings.map((r) => (
            <Reveal key={r.source} className="bg-avorio py-10 sm:px-4">
              <div className="flex items-end gap-4">
                <span className="font-serif text-7xl font-light leading-none md:text-8xl">{r.score}</span>
                <span className="pb-2 font-serif text-2xl text-nero/50">/5</span>
              </div>
              <div className="mt-4 flex gap-1 text-oro" aria-label={`Valutazione ${r.score} su 5`}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" aria-hidden />)}
              </div>
              <p className="mt-4 text-[0.72rem] uppercase tracking-[0.28em]">
                {r.source} — {r.count} recensioni
              </p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-nero/50">Valutazioni e numero di recensioni forniti dal ristorante, soggetti ad aggiornamento.</p>

        <ul className="mt-16 columns-1 gap-6 md:columns-2">
          {reviews.map((r, i) => {
            const dark = i % 2 === 0;
            return (
              <li key={r.quote} className="mb-6 break-inside-avoid">
                <Reveal delay={(i % 2) * 0.12}>
                  <figure className={`p-8 md:p-10 ${dark ? "bg-bosco text-avorio" : "border border-nero/15"}`}>
                    <span aria-hidden className="font-serif text-6xl leading-none text-oro">“</span>
                    <blockquote className="-mt-2 font-serif text-2xl font-light leading-snug md:text-3xl">{r.quote}</blockquote>
                    {(r.author || r.rating || r.source) && (
                      <figcaption className="mt-6 flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.26em] opacity-75">
                        {r.rating && (
                          <span className="flex gap-0.5 text-oro" aria-label={`${r.rating} stelle su 5`}>
                            {Array.from({ length: r.rating }).map((_, k) => <Star key={k} size={12} fill="currentColor" aria-hidden />)}
                          </span>
                        )}
                        {[r.author, r.source].filter(Boolean).join(" — ")}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
