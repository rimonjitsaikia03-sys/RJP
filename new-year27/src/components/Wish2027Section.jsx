import React from 'react';
import { motion } from 'framer-motion';
import { Flower2, Heart, Sparkles } from 'lucide-react';

const WISH_LINES = [


 'May your dreams find their wings and become reality.',

 'May your beautiful smile never fade, no matter what life brings.',

'May happiness find you in the most unexpected ways.',

'May all your hard work turn into success and beautiful achievements.',

'May 2027 heal the parts of you that 2026 could not be gentle with.',

'May you always be surrounded by genuine love, peace and positivity.',

'May you never doubt yourself, forget your worth or stop shining.'


];

export default function Wish2027Section() {
  return (
    <section
      id="wish"
      className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 py-20 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85 }}
        className="relative overflow-hidden rounded-[2rem] border border-pink-200/12 bg-gradient-to-br from-[#0c0518]/92 via-[#100616]/90 to-[#08030e]/95 p-7 sm:p-12 md:p-14 text-center backdrop-blur-xl shadow-2xl"
      >
        {/* Animated floating flowers */}
        <motion.div
          animate={{ rotate: [0, 12, 0], y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-pink-400/20 border border-pink-200/30 text-pink-200"
          aria-hidden="true"
        >
          <Flower2 className="h-7 w-7" />
        </motion.div>

        <span className="text-xs uppercase tracking-[0.25em] text-pink-200/80">
          My Wish For You In 2027
        </span>
        <h2 className="mt-2 font-display text-[clamp(2rem,5.5vw,3.1rem)] font-bold text-rosegold">
          A Year Full of Light 🌷
        </h2>

        <div className="mt-8 space-y-3.5">
          {WISH_LINES.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="font-display text-[clamp(1.12rem,2.7vw,1.42rem)] leading-relaxed text-pink-50/95"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 border-t border-pink-200/20 pt-6 font-display text-[clamp(1.2rem,3vw,1.55rem)] italic text-amber-100"
        >
          You deserve a beautiful year, a beautiful life, and countless beautiful moments.
        </motion.p>

        <div className="mt-5 flex justify-center gap-3 text-pink-300/80" aria-hidden="true">
          <Sparkles className="h-4 w-4 animate-pulse" />
          <Heart className="h-4 w-4 fill-pink-400/70 animate-bounce" />
          <Sparkles className="h-4 w-4 animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}
