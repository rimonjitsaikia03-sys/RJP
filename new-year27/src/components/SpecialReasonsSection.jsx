import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Smile, Star, Sun } from 'lucide-react';

const REASONS = [
  {
    id: 1,
    title: 'Your eyes',
    message: "Those big, beautiful eyes of yours have a charm of their own. I could get lost staring into them for hours and still find a thousand new reasons to fall for them.",
    icon: Smile,
  },
  {
    id: 2,
    title: 'Your voice',
    message: "Your voice is nothing less than magic to my ears. It's so melodious, so soothing and almost godlike. I swear, sometimes I could just sit quietly, listen to you talk and get completely drowned in your voice.",
    icon: Sparkles,
  },
  {
    id: 3,
    title: 'Your khong',
    message: 'Oh, how much I love your little anger and tantrums! Especially when I deliberately irritate you just to see you get annoyed. Your angry reactions are honestly one of my favourite things 😂.',
    icon: Sun,
  },
  {
    id: 4,
    title: 'Your existance',
    message: 'Simply because you exist. You make ordinary days feel a little more special, and somehow, just knowing you are around makes my world a little brighter.',
    icon: Star,
  },
  {
    id: 5,
    title: 'Your Heart',
    message: 'You have one of the purest and kindest hearts I have ever known. The way you care, the way you feel and the kindness you show say so much about the beautiful person you are. Never lose that part of yourself.',
    icon: Heart,
  },
];

function FlipCard({ item, index }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="perspective-1000 h-56 sm:h-60 w-full"
    >
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${item.title}: tap to reveal message`}
        className={`preserve-3d relative h-full w-full text-left transition-transform duration-700 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded-3xl ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl glass-card p-6 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400/25 to-purple-500/25 border border-pink-200/25 text-pink-200">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-2xl font-semibold text-rosegold">
            {item.title}
          </h3>
          <span className="mt-2 text-xs uppercase tracking-[0.18em] text-pink-200/65">
            Tap to reveal ✨
          </span>
        </div>

        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-pink-300/20 bg-gradient-to-br from-[#130620]/95 via-[#17071c]/95 to-[#090310]/98 p-6 text-center backdrop-blur-xl shadow-2xl">
          <Heart className="h-5 w-5 fill-pink-400 text-pink-300 mb-3" />
          <p className="font-display text-xl italic leading-relaxed text-pink-50">
            &ldquo;{item.message}&rdquo;
          </p>
          <span className="mt-4 text-[11px] uppercase tracking-[0.18em] text-pink-200/60">
            Tap to flip back
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export default function SpecialReasonsSection() {
  return (
    <section
      id="reasons"
      className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 py-20 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-pink-300/80">
          Why You Mean So Much
        </span>
        <h2 className="mt-2 font-display text-[clamp(2rem,5.5vw,3.3rem)] font-bold text-rosegold">
          A Few Reasons Why You&apos;re Special
        </h2>
        <p className="mt-3 text-sm sm:text-base text-pink-100/75">
          Tap any card to flip it open.
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REASONS.map((reason, idx) => (
          <FlipCard key={reason.id} item={reason} index={idx} />
        ))}
      </div>
    </section>
  );
}
