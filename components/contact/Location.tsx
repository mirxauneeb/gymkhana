import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { restaurant } from "@/data/restaurant";

export function Location() {
  return (
    <section id="location" className="bg-green-900 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">Find Us</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-cream-50 sm:text-4xl lg:text-5xl">
            In the heart of Civil Lines, Sheikhupura
          </h2>

          <address className="mt-8 space-y-1.5 not-italic leading-relaxed text-cream-200/80">
            <p className="font-display text-xl text-cream-50">
              {restaurant.name}
            </p>
            <p>{restaurant.address.line1}</p>
            <p>{restaurant.address.line2}</p>
            <p>
              {restaurant.address.city}, {restaurant.address.country}
            </p>
          </address>

          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href={restaurant.directionsUrl} external>
              Get Directions
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Contact Us
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-2xl border border-cream-100/10 shadow-lift">
            <iframe
              src={restaurant.mapEmbedUrl}
              title="Map showing the location of Gymkhana Restaurant, Civil Lines, Sheikhupura"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full grayscale-[35%] contrast-[1.05] sm:h-[440px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
