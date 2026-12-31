import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen } from 'lucide-react';

const FULL_LETTER = `As we step into 2027, I just want to remind you how incredibly special you are to me. ❤️

I don't know what this new year has planned for us, but I genuinely hope it brings you endless happiness, beautiful memories, success, good health and everything your heart wishes for.

And I want you to know how proud I am of you. I know 2026 wasn't the easiest year for you. You faced things that tested you, hurt you and challenged you in ways not everyone could understand. But look at you, you made it through! You kept going despite everything, and I hope you realise how strong you truly are. I'm so proud of the person you are and how far you've come. 🥹❤️

I hope 2027 is much kinder to you. May you smile a little more, worry a little less, overthink less and find happiness even in the smallest things.

And whenever life gets difficult, please remember that you don't have to deal with everything alone. You don't always have to be strong. I'll always be here for you, to listen, support you, cheer you up or simply sit with you through the tough days. You've got me, okay? ❤️

Also, just so you know, while I'm busy supporting you through everything, I might need a little support too. 😂 So please don't forget to tolerate my nonsense, listen to my random rants and occasionally spoil me with some attention hehee...

Thank you for being you and for making my world a little more beautiful just by being in it. I hope I get to see you achieve all your dreams and be there to celebrate every little victory of yours.

**Happy New Year, my Tikuluu** 🫶🏻

You deserve all the happiness in the world, and I genuinely hope 2027 gives you plenty of reasons to smile. Always remember, I'm proud of you, I believe in you, and I'm always in your corner. ❤️`;

export default function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    if (typedCount >= FULL_LETTER.length) return;

    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(c + 2, FULL_LETTER.length));
    }, 22);
    return () => clearTimeout(timer);
  }, [isOpen, typedCount]);

  return (
    <section
      id="letter"
      className="relative z-20 mx-auto max-w-3xl px-4 sm:px-6 py-20 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-pink-300/80">
          From My Heart
        </span>
        <h2 className="mt-2 font-display text-[clamp(2rem,5.5vw,3.3rem)] font-bold text-rosegold">
          A Little Message From My Heart
        </h2>
      </motion.div>

      <div className="mt-10 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="animate-pulse-glow group relative flex w-full max-w-md flex-col items-center justify-center rounded-3xl glass-card px-6 py-12 text-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              aria-label="Open love letter envelope"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-400/30 to-purple-500/30 border border-pink-200/30 text-pink-200 transition-transform group-hover:scale-110">
                <Mail className="h-7 w-7" />
              </div>
              <p className="mt-5 font-script text-3xl text-rosegold">
                Tap to Open Letter
              </p>
              <p className="mt-2 text-sm text-pink-100/70">
                A quiet note written just for you 💌
              </p>
            </motion.button>
          ) : (
            <motion.article
              key="open-letter"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="w-full rounded-3xl glass-card p-6 sm:p-10 md:p-12 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between border-b border-pink-200/15 pb-4">
                <div className="flex items-center gap-2.5 text-pink-200">
                  <MailOpen className="h-5 w-5" />
                  <span className="font-script text-2xl sm:text-3xl text-rosegold">
                    For You, Always
                  </span>
                </div>
                {typedCount < FULL_LETTER.length && (
                  <button
                    type="button"
                    onClick={() => setTypedCount(FULL_LETTER.length)}
                    className="min-h-[44px] px-3 text-xs text-pink-200/75 hover:text-pink-100 cursor-pointer"
                  >
                    Show all
                  </button>
                )}
              </div>

              <div className="whitespace-pre-line font-display text-[clamp(1.08rem,2.4vw,1.32rem)] leading-relaxed text-pink-50/95">
                {FULL_LETTER.slice(0, typedCount)}
                {typedCount < FULL_LETTER.length && (
                  <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-pink-300 align-middle" />
                )}
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
