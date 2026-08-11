"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/animations/Reveal";
import { restaurant } from "@/data/restaurant";

const icons = [
  /* All You Can Eat — plate */
  <svg key="plate" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-7 w-7">
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="4.5" />
  </svg>,
  /* Happy hour — clock */
  <svg key="clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>,
  /* Private dining — door */
  <svg key="door" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
    <rect x="5" y="3" width="14" height="18" rx="1.5" />
    <path d="M15 12h.01" />
  </svg>,
];

export function Services() {
  return (
    <section className="relative bg-green-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How We Serve"
          title="Three ways to dine at Gymkhana"
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {restaurant.services.map((s, i) => (
            <motion.article
              key={s.title}
              variants={staggerItem}
              data-cursor="button"
              className="group relative cursor-default overflow-hidden rounded-2xl border border-cream-100/10 bg-char-900/40 p-8 transition-all duration-400 hover:-translate-y-1.5 hover:border-brass-400/40 hover:bg-char-900/70 hover:shadow-lift"
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brass-400/0 blur-2xl transition-colors duration-500 group-hover:bg-brass-400/10"
              />
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brass-400/30 text-brass-300 transition-transform duration-400 group-hover:scale-110 group-hover:border-brass-400/70">
                {icons[i]}
              </div>
              <h3 className="mt-6 font-display text-2xl text-cream-50">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-cream-200/70">
                {s.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
