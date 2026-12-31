import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, Sparkles } from 'lucide-react';

export default function FinalSurpriseSection({
  onTriggerFireworks,
  onSwitchToSpecialMusic,
}) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);
    onSwitchToSpecialMusic?.();
    onTriggerFireworks?.(6);
  };

  return (
    <section
      id="final"
      className="relative z-20 mx-auto max-w-3xl px-4 sm:px-6 pt-16 pb-32 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-xs uppercase tracking-[0.25em] text-pink-300/80">
          Before You Go
        </span>
        <h2 className="mt-2 font-display text-[clamp(2rem,5.5vw,3.3rem)] font-bold text-rosegold">
          Wait... One Last Thing!
        </h2>
      </motion.div>

      <div className="mt-10 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="mystery-envelope"
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="animate-pulse-glow group flex w-full max-w-sm flex-col items-center justify-center rounded-3xl glass-card px-8 py-12 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              aria-label="Open final New Year surprise"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-400/35 to-amber-200/30 border border-pink-200/35 text-pink-100 transition-transform group-hover:scale-110">
                <Mail className="h-7 w-7" />
              </div>
              <span className="mt-5 font-script text-3xl text-rosegold">
                Open Final Surprise
              </span>
              <span className="mt-2 text-xs uppercase tracking-[0.2em] text-pink-200/70 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-amber-200" />
                Tap to reveal
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="final-letter"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="w-full rounded-3xl glass-card p-7 sm:p-11 text-left shadow-2xl"
            >
              <div className="space-y-4 font-display text-[clamp(1.12rem,2.5vw,1.35rem)] leading-relaxed text-pink-50/95">
                <p>
                  Out of all the beautiful things 2027 could bring, I hope it brings you a
                  thousand reasons to smile.
                </p>
                <p>
                  And if I get to be one of those reasons, that would make me incredibly happy.
                </p>
                <p>
                  I don&apos;t know what the future holds, but I hope it holds beautiful memories
                  for you.
                </p>
                <p>
                  Keep smiling, keep shining, and never forget how special you are.
                </p>
                <p className="font-semibold text-pink-200">
                  Happy New Year 2027, Beautiful! ❤️
                </p>
              </div>

              <div className="mt-8 border-t border-pink-200/20 pt-6 text-center">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="font-script text-[clamp(2rem,6vw,3.1rem)] text-rosegold drop-shadow-[0_4px_20px_rgba(244,114,182,0.4)]"
                >
                  <p>With lots of love, always ❤️</p>
                  <p>Your Rimrimii, Burhakesua ;) </p>
                </motion.p>

                <button
                  type="button"
                  onClick={() => onTriggerFireworks?.(5)}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-amber-200 px-6 py-2.5 text-sm font-semibold text-[#1a0826] shadow-lg transition hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Heart className="h-4 w-4 fill-current" />
                  <span>Celebrate Again 🎆</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
