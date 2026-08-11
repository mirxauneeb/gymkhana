import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-char-950 py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-brass-400/8 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow">See You At The Table</p>
          <h2 className="mt-6 font-display text-4xl leading-[1.08] text-cream-50 sm:text-6xl">
            Good food is better
            <span className="block text-brass-300">when it&apos;s shared.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-cream-200/70 sm:text-lg">
            Visit {restaurant.name} at Services Club, Civil Lines — and bring
            your appetite.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink href="#menu">Explore Menu</ButtonLink>
            <ButtonLink href={restaurant.directionsUrl} variant="outline" external>
              Get Directions
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Contact Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
