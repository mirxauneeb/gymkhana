"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, type PointerEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { restaurant, whatsappLink } from "@/data/restaurant";
import { images } from "@/data/images";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  const reduce = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);
  const wa = whatsappLink();

  function onMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse" || !glowRef.current) return;
    const { clientX, clientY } = e;
    glowRef.current.style.background = `radial-gradient(600px circle at ${clientX}px ${clientY}px, rgb(201 169 94 / 0.08), transparent 55%)`;
  }

  return (
    <section
      id="home"
      onPointerMove={onMove}
      className="relative flex min-h-dvh items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          priority
          sizes="100vw"
          className={`object-cover ${reduce ? "" : "animate-kenburns"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-char-950/95 via-char-950/75 to-char-950/40" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-char-900 to-transparent" />
      </div>

      {/* Cursor-following glow */}
      <div ref={glowRef} aria-hidden="true" className="absolute inset-0" />

      {/* Ambient decorative blobs */}
      {!reduce && (
        <>
          <div
            aria-hidden="true"
            className="animate-floaty absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-brass-500/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-floaty absolute bottom-[15%] right-[30%] h-56 w-56 rounded-full bg-green-700/20 blur-3xl [animation-delay:-7s]"
          />
        </>
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-20 sm:px-8">
        <motion.p {...fadeUp(0.15)} className="eyebrow">
          {restaurant.city} · {restaurant.country}
        </motion.p>

        <motion.h1
          {...fadeUp(0.3)}
          className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl"
        >
          A Taste Worth
          <span className="block text-brass-300">Gathering For</span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.45)}
          className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/80 sm:text-lg"
        >
          {restaurant.tagline}. From smoking-hot karahis and charcoal BBQ to
          fresh tandoor naan — Gymkhana Restaurant at Services Club, Civil
          Lines.
        </motion.p>

        <motion.div {...fadeUp(0.6)} className="mt-9 flex flex-wrap items-center gap-4">
          <ButtonLink href="#menu">Explore Menu</ButtonLink>
          <ButtonLink href={restaurant.directionsUrl} variant="outline" external>
            Get Directions
          </ButtonLink>
          {wa && (
            <ButtonLink href={wa} variant="ghost" external>
              WhatsApp
            </ButtonLink>
          )}
        </motion.div>

        <motion.div
          {...fadeUp(0.75)}
          className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-cream-200/60"
        >
          <span>All You Can Eat</span>
          <span aria-hidden="true" className="text-brass-400">·</span>
          <span>Happy Hour</span>
          <span aria-hidden="true" className="text-brass-400">·</span>
          <span>Private Dining</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer sm:block"
      >
        <span className="flex h-12 w-7 items-start justify-center rounded-full border border-cream-100/25 p-1.5">
          <span className="animate-scrollpulse h-2.5 w-1 rounded-full bg-brass-400" />
        </span>
      </motion.a>
    </section>
  );
}
