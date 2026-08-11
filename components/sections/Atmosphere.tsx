import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { images } from "@/data/images";

export function Atmosphere() {
  return (
    <section className="relative overflow-hidden py-32 sm:py-44">
      <div className="absolute inset-0">
        <Image
          src={images.atmosphere.src}
          alt={images.atmosphere.alt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-char-950/75" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow">The Experience</p>
          <h2 className="mt-5 font-display text-3xl leading-[1.15] text-cream-50 sm:text-5xl">
            Long dinners, loud laughter,
            <span className="block text-brass-300">and plates that keep coming</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-cream-200/80 sm:text-lg">
            Family dinners around the karahi, BBQ evenings that stretch past
            dessert, and a private dining room when the occasion calls for one.
            This is food meant for gathering.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
