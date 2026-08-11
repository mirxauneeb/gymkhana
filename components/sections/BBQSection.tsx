"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, staggerContainer, staggerItem } from "@/components/animations/Reveal";
import { formatPrice, itemsByCategory } from "@/data/menu";
import { images } from "@/data/images";

export function BBQSection() {
  const bbq = itemsByCategory("BBQ");
  const kababs = itemsByCategory("Kababs");
  const platter = bbq.find((i) => i.id === "gymkhana-special-bbq-platter");
  const rest = [...bbq.filter((i) => i.id !== platter?.id), ...kababs];

  return (
    <section className="relative overflow-hidden bg-char-950 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-400/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Visual */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl" data-cursor="explore">
              <Image
                src={images.bbq.src}
                alt={images.bbq.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-char-950/80 via-transparent to-transparent" />
              {platter && (
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="eyebrow">From the coals</p>
                  <p className="mt-2 font-display text-2xl text-cream-50 sm:text-3xl">
                    {platter.name}
                  </p>
                  {platter.price !== null && (
                    <p className="mt-1 text-lg font-semibold text-brass-300">
                      {formatPrice(platter.price)}
                    </p>
                  )}
                </div>
              )}
            </div>
            <div
              aria-hidden="true"
              className="absolute -right-5 -top-5 -z-10 h-40 w-40 rounded-2xl border border-brass-400/25"
            />
          </Reveal>

          {/* List */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">BBQ &amp; Kababs</p>
              <h2 className="mt-4 font-display text-3xl leading-[1.15] text-cream-50 sm:text-4xl lg:text-5xl">
                Charcoal, smoke &amp; slow patience
              </h2>
              <p className="mt-5 leading-relaxed text-cream-200/70 sm:text-lg">
                Botis, kababs and grills — marinated, skewered and finished
                over open coals.
              </p>
            </Reveal>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-10 divide-y divide-cream-100/8"
            >
              {rest.map((item) => (
                <motion.li
                  key={item.id}
                  variants={staggerItem}
                  className="group flex items-baseline gap-3 py-3.5"
                >
                  <span className="font-medium text-cream-100 transition-colors group-hover:text-brass-300">
                    {item.name}
                    {item.special && (
                      <span className="ml-2 align-middle rounded-full bg-brass-400/15 px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.15em] text-brass-300">
                        Special
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex-1 border-b border-dotted border-cream-100/15"
                  />
                  <span className="text-right">
                    {item.price !== null && (
                      <span className="font-semibold text-brass-300">
                        {formatPrice(item.price)}
                      </span>
                    )}
                    {item.serving && (
                      <span className="block text-xs text-cream-200/50">
                        {item.serving}
                      </span>
                    )}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
