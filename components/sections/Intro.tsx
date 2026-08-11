import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { images } from "@/data/images";

export function Intro() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">About Gymkhana</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-cream-50 sm:text-4xl lg:text-5xl">
            Traditional Flavors.
            <span className="block text-brass-300">Memorable Gatherings.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream-200/75 sm:text-lg">
            At Services Club in Civil Lines, Sheikhupura, Gymkhana Restaurant
            brings together the food Pakistani families gather around —
            slow-cooked karahis and handis, charcoal BBQ, Chinese favourites,
            fresh naan from the tandoor, pizzas, burgers, desserts and drinks.
          </p>
          <p className="mt-4 text-base leading-relaxed text-cream-200/75 sm:text-lg">
            One kitchen, one long table&apos;s worth of choices — whether
            you&apos;re here for an all-you-can-eat evening, a happy-hour bite,
            or a private dinner in your own room.
          </p>
          <div className="divider-brass mt-8 w-24" />
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-[4/5]" data-cursor="explore">
            <Image
              src={images.intro.src}
              alt={images.intro.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-char-950/60 via-transparent to-transparent" />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -left-5 -z-10 h-40 w-40 rounded-2xl border border-brass-400/30"
          />
        </Reveal>
      </div>
    </section>
  );
}
