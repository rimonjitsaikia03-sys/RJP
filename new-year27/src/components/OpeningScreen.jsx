import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

export default function OpeningScreen({ onOpen }) {
  const [bursting, setBursting] = useState(false);

  const handleClick = () => {
    if (bursting) return;
    setBursting(true);
    onOpen();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-5 py-12 text-center"
      aria-label="New Year Surprise Welcome"
    >
      {/* Ambient radial halo */}
      <div
        className="pointer-events-none absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-pink-500/20 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative max-w-xl"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full glass-card text-pink-300"
          aria-hidden="true"
        >
          <Heart className="h-7 w-7 fill-pink-400/50 text-pink-200" />
        </motion.div>

        <h1 className="font-script text-[clamp(2.8rem,9vw,5.25rem)] leading-tight text-rosegold drop-shadow-[0_6px_28px_rgba(244,114,182,0.35)]">
          Hey, Beautiful! ❤️
        </h1>

        <p className="mt-4 font-display text-[clamp(1.2rem,3.5vw,1.65rem)] italic text-pink-100/85">
          I&apos;ve created a little something just for you…
        </p>

        <div className="mt-10 flex justify-center">
          <motion.button
            type="button"
            onClick={handleClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="animate-pulse-glow group relative inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-400 via-rose-300 to-amber-200 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#1a0826] shadow-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-200 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#1a0826] transition-transform group-hover:rotate-12" />
            <span>✨ Open Your New Year Surprise ✨</span>
          </motion.button>
        </div>

        {/* Release hearts & sparkles on click */}
        <AnimatePresence>
          {bursting && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              {Array.from({ length: 18 }).map((_, idx) => {
                const angle = (Math.PI * 2 * idx) / 18;
                const dist = 90 + (idx % 3) * 45;
                return (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                    animate={{
                      opacity: 0,
                      x: Math.cos(angle) * dist,
                      y: Math.sin(angle) * dist - 30,
                      scale: 1.35,
                    }}
                    transition={{ duration: 0.95, ease: 'easeOut' }}
                    className="absolute text-lg text-pink-300"
                  >
                    {idx % 2 === 0 ? '❤️' : '✨'}
                  </motion.span>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
