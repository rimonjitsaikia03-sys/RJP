import React, { useMemo } from 'react';

export default function StarryBackground({ lowPower = false }) {
  const starCount = lowPower ? 36 : 75;
  const heartCount = lowPower ? 6 : 12;
  const petalCount = lowPower ? 5 : 10;

  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: (i % 3) + 1.2,
        delay: `${(i % 8) * 0.55}s`,
        duration: `${2.8 + (i % 4)}s`,
      })),
    [starCount]
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: heartCount }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 95}%`,
        size: 12 + (i % 4) * 5,
        delay: `${i * 1.4}s`,
        duration: `${11 + (i % 5) * 2}s`,
      })),
    [heartCount]
  );

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 9) % 96}%`,
        delay: `${i * 1.7}s`,
        duration: `${10 + (i % 4) * 2.5}s`,
      })),
    [petalCount]
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Ambient ultra-dark midnight obsidian gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 15%, rgba(92, 38, 140, 0.08), transparent 46%), radial-gradient(circle at 82% 20%, rgba(145, 48, 95, 0.07), transparent 46%), radial-gradient(circle at 50% 88%, rgba(180, 130, 90, 0.04), transparent 52%), linear-gradient(180deg, #010004 0%, #05020c 52%, #080312 100%)',
        }}
      />

      {/* Twinkling stars */}
      {stars.map((s) => (
        <span
          key={`star-${s.id}`}
          className="animate-twinkle absolute rounded-full bg-[#fff5f7]"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
            boxShadow: '0 0 8px rgba(253, 230, 138, 0.7)',
          }}
        />
      ))}

      {/* Floating translucent hearts */}
      {hearts.map((h) => (
        <span
          key={`heart-${h.id}`}
          className="animate-float-up absolute text-pink-300/35 select-none"
          style={{
            left: h.left,
            fontSize: `${h.size}px`,
            animationDelay: h.delay,
            animationDuration: h.duration,
          }}
        >
          ♥
        </span>
      ))}

      {/* Drifting rose petals */}
      {petals.map((p) => (
        <span
          key={`petal-${p.id}`}
          className="animate-petal-fall absolute h-3 w-2 rounded-tl-full rounded-br-full bg-gradient-to-br from-rose-300/45 to-pink-500/30 blur-[0.3px]"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
