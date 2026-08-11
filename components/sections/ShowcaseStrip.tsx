import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { formatPrice, itemsByCategory, type MenuCategory } from "@/data/menu";

interface ShowcaseStripProps {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  category: MenuCategory;
  image: { src: string; alt: string };
  reverse?: boolean;
}

/**
 * Editorial split section: image + a compact price list for one category.
 * Used for Tandoor and Pakistani showcases.
 */
export function ShowcaseStrip({
  id,
  eyebrow,
  title,
  description,
  category,
  image,
  reverse = false,
}: ShowcaseStripProps) {
  const items = itemsByCategory(category);

  return (
    <section id={id} className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className={reverse ? "lg:order-2" : ""}>
          <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl" data-cursor="explore">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-char-950/50 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className={reverse ? "lg:order-1" : ""}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl leading-[1.15] text-cream-50 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 leading-relaxed text-cream-200/70">{description}</p>

          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item.id}
                className="group flex items-baseline gap-2 border-b border-cream-100/8 py-3"
              >
                <span className="text-sm font-medium text-cream-100 transition-colors group-hover:text-brass-300">
                  {item.name}
                </span>
                <span
                  aria-hidden="true"
                  className="flex-1 border-b border-dotted border-cream-100/15"
                />
                {item.price !== null && (
                  <span className="text-sm font-semibold text-brass-300">
                    {formatPrice(item.price)}
                  </span>
                )}
                {item.price === null && item.serving && (
                  <span className="text-xs text-cream-200/50">{item.serving}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
