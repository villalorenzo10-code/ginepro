import { site } from "@/data/site";
import { CursorToggle } from "./Cursor";
import Year from "./Year";

const nav = [
  ["La nostra cucina", "#cucina"], ["Menu", "#menu"], ["Gallery", "#gallery"],
  ["Recensioni", "#recensioni"], ["Prenota", "#prenota"], ["Contatti", "#contatti"],
] as const;

export default function Footer() {
  const social = [["Instagram", site.instagram], ["Facebook", site.facebook]].filter(([, u]) => u);
  return (
    <footer className="bg-nero px-6 pb-10 pt-24 text-avorio md:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-serif text-6xl font-light tracking-[0.18em] md:text-8xl">GINEPRO</p>
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.4em] text-oro">Il gusto autentico di Roma</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-4 text-[0.72rem] uppercase tracking-[0.26em] text-avorio/70">
              {nav.map(([l, h]) => (
                <li key={h}><a href={h} className="transition-colors hover:text-oro">{l}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        {social.length > 0 && (
          <ul className="mt-12 flex gap-8 text-[0.72rem] uppercase tracking-[0.26em]">
            {social.map(([name, url]) => (
              <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="text-avorio/70 transition-colors hover:text-oro">{name}</a></li>
            ))}
          </ul>
        )}

        <div className="mt-16 flex flex-col gap-4 border-t border-avorio/10 pt-8 text-xs text-avorio/50 md:flex-row md:items-center md:justify-between">
          <p>
            © <Year /> {site.legal.company || "Ginepro"}. Tutti i diritti riservati.
            {site.legal.vat && ` P. IVA ${site.legal.vat}.`}
          </p>
          <CursorToggle />
        </div>
      </div>
    </footer>
  );
}
