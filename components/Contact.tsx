import { Clock, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Cta from "./Cta";
import { site } from "@/data/site";

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-5 border-t border-nero/15 py-6">
      <span className="mt-1 text-oro" aria-hidden>{icon}</span>
      <div>
        <h3 className="text-[0.66rem] uppercase tracking-[0.3em] text-bosco/70">{title}</h3>
        <div className="mt-2 font-serif text-2xl font-light">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contatti" className="bg-avorio py-28 text-nero lg:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow">07 — Contatti</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-serif text-5xl font-light leading-[1] md:text-7xl">Vieni a trovarci</h2>
            <p className="mt-6 max-w-sm font-light leading-relaxed text-nero/70">Ti aspettiamo nel cuore di Trastevere, a Roma.</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10">
            {site.address && <Row icon={<MapPin size={18} />} title="Indirizzo">{site.address}</Row>}
            {site.phone && (
              <Row icon={<Phone size={18} />} title="Telefono">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-bosco">{site.phone}</a>
              </Row>
            )}
            {site.email && (
              <Row icon={<Mail size={18} />} title="Email">
                <a href={`mailto:${site.email}`} className="hover:text-bosco">{site.email}</a>
              </Row>
            )}
            {site.hours.length > 0 && (
              <Row icon={<Clock size={18} />} title="Orari">
                <ul className="space-y-1">
                  {site.hours.map((h) => <li key={h.days}>{h.days} — {h.time}</li>)}
                </ul>
              </Row>
            )}
            <div className="flex flex-wrap gap-4 border-t border-nero/15 pt-8">
              <Cta href={site.mapsUrl} variant="dark">Apri su Google Maps</Cta>
              {site.instagram && (
                <a href={site.instagram} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-4 text-[0.72rem] uppercase tracking-[0.26em] hover:text-bosco">
                  Instagram <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
              {site.facebook && (
                <a href={site.facebook} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-4 text-[0.72rem] uppercase tracking-[0.26em] hover:text-bosco">
                  Facebook <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-bosco lg:h-full lg:min-h-[640px]">
            <iframe
              title="Mappa di Ginepro a Trastevere, Roma"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.35] contrast-[1.05]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
