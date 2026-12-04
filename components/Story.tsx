import Photo from "./Photo";
import Reveal from "./Reveal";
import { images } from "@/data/images";

export default function Story() {
  return (
    <section id="cucina" className="relative overflow-hidden bg-avorio py-28 text-nero lg:py-44">
      <div className="mx-auto grid max-w-[1500px] gap-y-20 px-6 md:px-12 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-5 lg:pt-16">
          <Reveal><p className="eyebrow">01 — La nostra cucina</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-serif text-5xl font-light leading-[1] md:text-7xl">
              Una passione<br />
              <em className="text-bosco">che si assapora</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-md text-lg font-light leading-relaxed text-nero/75">
              Nel cuore di Trastevere, Ginepro celebra il piacere della buona cucina italiana. Sapori della tradizione romana,
              pasta fresca, specialità di mare e cocktail ricercati si incontrano in un ambiente pensato per condividere momenti speciali.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <dl className="mt-14 grid max-w-md grid-cols-2 gap-8 border-t border-nero/15 pt-8 text-sm">
              <div>
                <dt className="text-[0.66rem] uppercase tracking-[0.3em] text-bosco/70">Cucina</dt>
                <dd className="mt-2 font-serif text-xl">Romana, di terra e di mare</dd>
              </div>
              <div>
                <dt className="text-[0.66rem] uppercase tracking-[0.3em] text-bosco/70">Quartiere</dt>
                <dd className="mt-2 font-serif text-xl">Trastevere, Roma</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <Photo src={images.story.src} alt={images.story.alt} parallax
            sizes="(min-width: 1024px) 55vw, 100vw" className="relative aspect-[4/5] w-full lg:aspect-[5/6]" />
          <div className="absolute -bottom-10 left-6 hidden w-2/5 border-[10px] border-avorio md:block lg:-left-16">
            <Photo src={images.story2.src} alt={images.story2.alt} sizes="25vw" className="relative aspect-square w-full" />
          </div>
          <span aria-hidden className="absolute -right-2 top-0 hidden origin-top-right rotate-90 text-[0.62rem] uppercase tracking-[0.5em] text-bosco/60 xl:block">
            Trastevere — Roma
          </span>
        </div>
      </div>
    </section>
  );
}
