import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sparkles } from 'lucide-react';

const QUOTES = [
  '“In a sky full of stars, my eyes always find the same constellations—the moments we shared.”',
  '“Some people feel like home, even in a quiet room under a midnight sky.”',
  '“Here’s to late-night laughs, soft songs, and memories we haven’t made yet.”',
];

export default function LittleUniverseSection() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setQuoteIdx((q) => (q + 1) % QUOTES.length);
    }, 5500);

    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="universe"
      className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 py-20 sm:py-28"
    >
      {/* ANIMATED MOON AND HEADER */}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center text-center"
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 via-pink-100 to-purple-300 shadow-[0_0_55px_rgba(253,230,138,0.45)]"
        >
          <Moon className="h-11 w-11 text-[#1c0b2e]/80 fill-[#1c0b2e]/15" />
          <span className="absolute -right-3 -top-2 text-lg text-pink-300">
            ❤️
          </span>
        </motion.div>

        <span className="text-xs uppercase tracking-[0.25em] text-pink-300/80">
          Our Little Universe
        </span>

        <h2 className="mt-2 max-w-2xl font-display text-[clamp(2rem,5.5vw,3.3rem)] font-bold text-rosegold">
          Some Moments Deserve To Be Remembered Forever
        </h2>

        <div className="mt-6 min-h-[76px] max-w-2xl flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
              className="font-display text-lg sm:text-xl italic text-pink-100/85"
            >
              {QUOTES[quoteIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-col items-center gap-2"
        >
          <Sparkles className="h-6 w-6 text-pink-300" />

         
        </motion.div>
      </motion.div>

      {/* PRIVACY MESSAGE */}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-pink-300/30 bg-gradient-to-br from-[#261039] via-[#42164d] to-[#160b29] px-6 py-16 text-center shadow-xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 text-5xl"
        >
          ❤️
        </motion.div>

        <h3 className="max-w-2xl font-display text-2xl sm:text-3xl font-bold text-rosegold">
          Our Special Moments
        </h3>

        <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-pink-100/80">
          Our special moments have been removed due to privacy concerns,
          but I'll share the video recording of this part with you,
          okay, Pualii? ❤️
        </p>

        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-8 flex items-center gap-2 text-pink-300"
        >
          <Sparkles className="h-5 w-5" />
          <span className="font-display italic text-sm">
            Some memories are too special to be displayed...
          </span>
          <Sparkles className="h-5 w-5" />
        </motion.div>
      </motion.div>

      {/* ENDING MESSAGE */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-16 text-center"
      >
        <p className="font-display text-xl sm:text-2xl italic text-pink-200">
          "Some memories never fade, and some people never stop being special." ❤️
        </p>

        <div className="mt-4 flex justify-center gap-2">
          <span className="text-pink-300">✦</span>
          <span className="text-amber-200">♥</span>
          <span className="text-pink-300">✦</span>
        </div>
      </motion.div>
    </section>
  );
}