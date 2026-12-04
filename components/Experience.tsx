import Photo from "./Photo";
import Reveal from "./Reveal";
import Cta from "./Cta";
import { images } from "@/data/images";

export default function Experience() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-nero">
      <Photo src={images.experience.src} alt={images.experience.alt} parallax zoom={false}
        sizes="100vw" className="absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-nero/60" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center">
        <Reveal>
          <h2 className="font-serif text-4xl font-light leading-[1.05] text-avorio md:text-7xl">
            Non solo una cena.<br /><em className="text-oro">Un&apos;esperienza da ricordare.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-8 max-w-lg text-lg font-light leading-relaxed text-avorio/85">
            Dalla prima accoglienza all&apos;ultimo assaggio, ogni momento è parte dell&apos;esperienza Ginepro.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-12">
          <Cta href="#prenota">Prenota un tavolo</Cta>
        </Reveal>
      </div>
    </section>
  );
}
