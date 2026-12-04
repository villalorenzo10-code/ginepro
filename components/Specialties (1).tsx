import Image from "next/image";
import Reveal from "./Reveal";
import { images } from "@/data/images";

const items = [
  { n: "01", title: "La cucina romana", text: "Carbonara, cacio e pepe, amatriciana e i grandi classici della tradizione.", img: images.romana },
  { n: "02", title: "Il mare", text: "Pasta fresca ai frutti di mare, astice e specialità di pesce.", img: images.mare },
  { n: "03", title: "Pizza & cocktail", text: "Pizza e cocktail per accompagnare ogni momento della giornata.", img: images.pizzaCocktail },
];

export default function Specialties() {
  return (
    <section id="specialita" className="bg-bosco py-28 text-avorio lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal><p className="eyebrow">02 — Specialità</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-3xl font-serif text-5xl font-light leading-[1] md:text-7xl">Il sapore della tradizione</h2>
        </Reveal>

        <ul className="mt-16 flex flex-col gap-4 lg:h-[78vh] lg:flex-row">
          {items.map((it) => (
            <li key={it.n} tabIndex={0}
              className="group relative min-h-[68vh] overflow-hidden bg-nero outline-none transition-[flex] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-1 focus-visible:ring-oro lg:min-h-0 lg:flex-1 lg:hover:flex-[1.7] lg:focus-within:flex-[1.7] lg:focus-visible:flex-[1.7]">
              <Image src={it.img.src} alt={it.img.alt} fill sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-nero/50 transition-colors duration-700 group-hover:bg-nero/25" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-nero/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-10">
                <span className="font-serif text-lg text-oro">{it.n}</span>
                <h3 className="mt-3 font-serif text-4xl font-light md:text-5xl">{it.title}</h3>
                <p className="mt-4 max-w-sm font-light leading-relaxed text-avorio/85 transition-all duration-700 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
                  {it.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
