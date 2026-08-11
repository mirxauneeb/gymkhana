"use client";

import { motion } from "framer-motion";
import { Reveal, staggerContainer, staggerItem } from "@/components/animations/Reveal";
import { specialOffer } from "@/data/menu";

export function Offer() {
  return (
    <section id="specials" className="relative overflow-hidden bg-green-900 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute -left-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-brass-400/8 blur-3xl"
      />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow">{specialOffer.subtitle}</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] text-cream-50 sm:text-6xl">
            {specialOffer.title}
          </h2>
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-brass-400/40 bg-brass-400/10 px-5 py-2">
            <span className="h-2 w-2 rounded-full bg-brass-400" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brass-300">
              Offer
            </span>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-5 sm:grid-cols-3"
        >
          {specialOffer.items.map((offer) => (
            <motion.div
              key={offer.name}
              variants={staggerItem}
              data-cursor="button"
              className="group cursor-default rounded-2xl border border-cream-100/10 bg-char-900/40 p-8 transition-all duration-400 hover:-translate-y-1.5 hover:border-brass-400/50 hover:shadow-lift"
            >
              <p className="font-display text-2xl text-cream-50 transition-colors group-hover:text-brass-300">
                {offer.name}
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-cream-200/60">
                {offer.note}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.2}>
          <p className="mt-10 text-sm text-cream-200/50">
            {specialOffer.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
