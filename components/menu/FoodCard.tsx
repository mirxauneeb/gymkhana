"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Tilt } from "@/components/animations/Tilt";
import { staggerItem } from "@/components/animations/Reveal";
import { formatPrice, type MenuItem } from "@/data/menu";

interface FoodCardProps {
  item: MenuItem;
  image: { src: string; alt: string };
  tilt?: boolean;
}

/** Rich visual card used for featured/signature dishes. */
export function FoodCard({ item, image, tilt = false }: FoodCardProps) {
  const inner = (
    <motion.article
      variants={staggerItem}
      data-cursor="view"
      className="group relative cursor-default overflow-hidden rounded-2xl border border-cream-100/10 bg-char-850 transition-all duration-400 hover:-translate-y-1.5 hover:border-brass-400/40 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char-950/85 via-char-950/10 to-transparent" />
        {item.special && (
          <span className="absolute left-4 top-4 rounded-full bg-brass-400 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-char-950">
            Special
          </span>
        )}
        {item.serving && (
          <span className="absolute right-4 top-4 rounded-full border border-cream-100/30 bg-char-950/60 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-cream-100 backdrop-blur">
            {item.serving.replace(" pieces", " pcs")}
          </span>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 p-5">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-brass-400/90">
            {item.category}
          </p>
          <h3 className="mt-1.5 font-display text-xl leading-snug text-cream-50">
            {item.name}
          </h3>
        </div>
        {item.price !== null && (
          <p className="whitespace-nowrap font-semibold text-brass-300 transition-transform duration-300 group-hover:scale-110">
            {formatPrice(item.price)}
          </p>
        )}
      </div>

      {/* Hover arrow */}
      <span
        aria-hidden="true"
        className="absolute bottom-5 right-5 translate-x-2 text-brass-400 opacity-0 transition-all duration-300 group-hover:translate-x-0 lg:group-hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </motion.article>
  );

  return tilt ? <Tilt>{inner}</Tilt> : inner;
}
