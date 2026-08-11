"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Brief branded intro — fades out in ~1.2s. Skipped for reduced motion. */
export function Loader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduce ? 0 : 1200);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-char-950"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="font-display text-3xl text-cream-50">Gymkhana</p>
            <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.4em] text-brass-400">
              Restaurant · Sheikhupura
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
