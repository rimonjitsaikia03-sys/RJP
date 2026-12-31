import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const TARGET_DATE = new Date(2027, 0, 1, 0, 0, 0);

function getTimeLeft() {
  const diff = TARGET_DATE.getTime() - Date.now();
  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function HeroSection({ onBurstFireworks }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [previewMidnight, setPreviewMidnight] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const isMidnight = timeLeft.total === 0 || previewMidnight;

  const units = [
    { label: 'Days', value: pad(timeLeft.days) },
    { label: 'Hours', value: pad(timeLeft.hours) },
    { label: 'Minutes', value: pad(timeLeft.minutes) },
    { label: 'Seconds', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="hero"
      className="relative z-20 flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 pt-16 pb-20 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-4xl"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs sm:text-sm uppercase tracking-[0.2em] text-pink-200/90">
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>{isMidnight ? 'Midnight Celebration' : 'Counting Down Together'}</span>
          <Heart className="h-3.5 w-3.5 fill-pink-400 text-pink-300" />
        </div>

        <h1 className="font-display text-[clamp(2.6rem,9.5vw,6.2rem)] font-bold leading-[1.03] tracking-tight text-rosegold drop-shadow-[0_10px_35px_rgba(244,114,182,0.3)]">
          HAPPY NEW YEAR 2027 ❤️
        </h1>

        <p className="mx-auto mt-6 max-w-2xl font-display text-[clamp(1.15rem,2.8vw,1.55rem)] italic leading-relaxed text-pink-100/90">
          &ldquo;New year, new beginnings, but some people will always remain special. And
          you&apos;re definitely one of them. ❤️&rdquo;
        </p>

        {/* Countdown or Celebration Mode */}
        <div className="mt-10">
          {isMidnight ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto max-w-xl rounded-3xl glass-card px-6 py-7 sm:px-10"
            >
              <p className="font-script text-[clamp(2.2rem,7vw,3.5rem)] text-rosegold">
                Welcome to 2027, My Special One ✨
              </p>
              <p className="mt-2 text-sm sm:text-base text-pink-100/80">
                May every single day of this new year glow as brightly as you do.
              </p>
            </motion.div>
          ) : (
            <div
              className="mx-auto grid max-w-2xl grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
              role="timer"
              aria-live="polite"
            >
              {units.map((u) => (
                <div
                  key={u.label}
                  className="glass-card rounded-2xl px-3 py-5 sm:py-6 flex flex-col items-center justify-center"
                >
                  <span className="font-display text-[clamp(2.1rem,6vw,3.4rem)] font-bold tabular-nums leading-none text-white">
                    {u.value}
                  </span>
                  <span className="mt-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-pink-200/80">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onBurstFireworks?.(4)}
            className="min-h-[44px] rounded-full bg-gradient-to-r from-pink-400 to-amber-200 px-6 py-2.5 text-sm font-semibold text-[#1a0826] shadow-lg transition hover:scale-105 active:scale-95 cursor-pointer"
          >
            🎆 Launch Fireworks
          </button>
          <button
            type="button"
            onClick={() => {
              setPreviewMidnight((p) => !p);
              onBurstFireworks?.(3);
            }}
            className="min-h-[44px] rounded-full glass-card px-6 py-2.5 text-sm font-medium text-pink-100 transition hover:bg-white/15 active:scale-95 cursor-pointer"
          >
            {previewMidnight ? 'Show Countdown' : 'Preview Midnight ✨'}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
