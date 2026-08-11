"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/components/animations/Reveal";
import { images } from "@/data/images";

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = images.gallery;

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) =>
        cur === null ? null : (cur + dir + items.length) % items.length
      ),
    [items.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

  return (
    <section id="gallery" className="bg-char-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="A look at the table"
          description="Placeholder imagery — soon to be replaced with photographs from the restaurant itself."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 columns-2 gap-4 sm:columns-3 [&>*]:mb-4"
        >
          {items.map((img, i) => (
            <motion.button
              key={img.src + i}
              variants={staggerItem}
              onClick={() => setLightbox(i)}
              data-cursor="view"
              aria-label={`Open image: ${img.alt}`}
              className={`group relative block w-full cursor-pointer overflow-hidden rounded-xl ${
                i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 640px) 30vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-char-950/0 transition-colors duration-400 group-hover:bg-char-950/30" />
              <span className="absolute bottom-3 left-3 translate-y-2 rounded-full bg-char-950/70 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-cream-100 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.tag}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-char-950/95 p-4 backdrop-blur-md sm:p-10"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl"
            >
              <Image
                src={items[lightbox].src}
                alt={items[lightbox].alt}
                fill
                sizes="90vw"
                className="object-cover"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-char-950/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-cream-100 backdrop-blur">
                {items[lightbox].tag}
              </span>
            </motion.div>

            <button
              onClick={close}
              aria-label="Close image viewer"
              className="absolute right-5 top-5 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-cream-100/20 bg-char-900/60 text-cream-100 backdrop-blur transition-colors hover:border-brass-400/60 hover:text-brass-300"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                onClick={(e) => {
                  e.stopPropagation();
                  step(dir);
                }}
                aria-label={dir === 1 ? "Next image" : "Previous image"}
                className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-cream-100/20 bg-char-900/60 text-cream-100 backdrop-blur transition-colors hover:border-brass-400/60 hover:text-brass-300 sm:flex ${
                  dir === 1 ? "right-5" : "left-5"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-5 w-5 ${dir === -1 ? "rotate-180" : ""}`}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
