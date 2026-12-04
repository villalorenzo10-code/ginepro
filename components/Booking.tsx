"use client";
import { FormEvent, useEffect, useState } from "react";
import Reveal from "./Reveal";
import Cta from "./Cta";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "error" | "unavailable";

const field =
  "w-full border-0 border-b border-avorio/30 bg-transparent py-3 text-avorio placeholder:text-avorio/30 focus:border-oro focus:outline-none focus:ring-0 [color-scheme:dark]";
const label = "mb-1 block text-[0.66rem] uppercase tracking-[0.28em] text-salvia";

export default function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toISOString().split("T")[0]), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!site.bookingEndpoint) { setStatus("unavailable"); return; }
    setStatus("sending");
    try {
      const res = await fetch(site.bookingEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const contactLine = [site.phone && `telefono ${site.phone}`, site.email && `email ${site.email}`].filter(Boolean).join(" oppure ");

  return (
    <section id="prenota" className="bg-bosco py-28 text-avorio lg:py-40">
      <div className="mx-auto grid max-w-[1300px] gap-16 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow">06 — Prenotazione</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-serif text-5xl font-light leading-[1] md:text-7xl">Prenota un tavolo</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-sm font-light leading-relaxed text-avorio/75">
              Lascia i tuoi dati: la richiesta sarà valida solo dopo la conferma da parte del ristorante.
            </p>
            {contactLine && <p className="mt-6 text-sm text-avorio/60">Preferisci contattarci? {contactLine}.</p>}
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" delay={0.15}>
          <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-7 md:grid-cols-2">
            <div><label htmlFor="nome" className={label}>Nome</label>
              <input id="nome" name="nome" required autoComplete="given-name" className={field} /></div>
            <div><label htmlFor="cognome" className={label}>Cognome</label>
              <input id="cognome" name="cognome" required autoComplete="family-name" className={field} /></div>
            <div><label htmlFor="email" className={label}>Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={field} /></div>
            <div><label htmlFor="telefono" className={label}>Telefono</label>
              <input id="telefono" name="telefono" type="tel" required autoComplete="tel" className={field} /></div>
            <div><label htmlFor="data" className={label}>Data</label>
              <input id="data" name="data" type="date" required min={today} className={field} /></div>
            <div><label htmlFor="orario" className={label}>Orario</label>
              <input id="orario" name="orario" type="time" required className={field} /></div>
            <div className="md:col-span-2">
              <label htmlFor="persone" className={label}>Numero di persone</label>
              <select id="persone" name="persone" required defaultValue="2" className={`${field} bg-bosco`}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
                <option value="12+">Più di 12</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="note" className={label}>Note aggiuntive</label>
              <textarea id="note" name="note" rows={3} className={field} />
            </div>

            <label className="flex items-start gap-3 text-sm text-avorio/70 md:col-span-2">
              <input type="checkbox" name="consenso" required className="mt-1 accent-[#B89A62]" />
              Acconsento al trattamento dei miei dati per la gestione della richiesta di prenotazione.
            </label>

            <div className="md:col-span-2">
              <Cta type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Invio in corso" : "Invia la richiesta"}
              </Cta>
              <p role="status" aria-live="polite" className="mt-6 min-h-6 text-sm leading-relaxed text-avorio/80">
                {status === "sent" && "Richiesta inviata. Il ristorante ti contatterà per confermare: la prenotazione non è valida finché non riceverai conferma."}
                {status === "error" && "Non siamo riusciti a inviare la richiesta. Riprova tra poco."}
                {status === "unavailable" && `La prenotazione online non è ancora attiva e la richiesta non è stata inviata.${contactLine ? ` Contattaci via ${contactLine}.` : ""}`}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
