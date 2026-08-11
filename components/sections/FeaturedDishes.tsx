"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer } from "@/components/animations/Reveal";
import { FoodCard } from "@/components/menu/FoodCard";
import { menu } from "@/data/menu";
import { images } from "@/data/images";

const featuredIds: { id: string; image: keyof typeof images.dishes }[] = [
  { id: "chicken-karahi", image: "karahi" },
  { id: "gymkhana-special-mutton-handi", image: "handi" },
  { id: "gymkhana-special-bbq-platter", image: "platter" },
  { id: "chicken-malai-boti", image: "boti" },
  { id: "gymkhana-special-kabab", image: "kabab" },
  { id: "gymkhana-special-rice", image: "rice" },
  { id: "gymkhana-special-pizza", image: "pizza" },
  { id: "gymkhana-special-burger", image: "burger" },
  { id: "loaded-fries", image: "fries" },
  { id: "chicken-mughlai-karahi", image: "mughlai" },
];

export function FeaturedDishes() {
  const items = featuredIds
    .map(({ id, image }) => ({
      item: menu.find((m) => m.id === id),
      image: images.dishes[image],
    }))
    .filter((x): x is { item: NonNullable<typeof x.item>; image: typeof x.image } => Boolean(x.item));

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured From Our Menu"
            title="Dishes the tandoor and grill are known for"
            description="A first taste of the kitchen — karahis, BBQ, and the house specials that carry the Gymkhana name."
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {items.slice(0, 8).map(({ item, image }, i) => (
            <FoodCard key={item.id} item={item} image={image} tilt={i < 2} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
