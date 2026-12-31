import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Disc3, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const SESSION_PREF_KEY = 'ny2027_music_pref';
const MAIN_AUDIO_PATH = `${import.meta.env.BASE_URL}music/my.mp3`;
const SPECIAL_AUDIO_PATH = `${import.meta.env.BASE_URL}music/tiku.mp3`;

// Soft, dreamy romantic piano progression (Cmaj7 -> Am9 -> Fmaj7 -> G6)
const PIANO_CHORDS = [
  [261.63, 329.63, 392.0, 493.88, 659.25], // Cmaj7
  [220.0, 261.63, 329.63, 392.0, 493.88],  // Am9
  [174.61, 220.0, 261.63, 329.63, 523.25], // Fmaj7
  [196.0, 246.94, 293.66, 329.63, 587.33], // G6
];

export function useRomanticAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_PREF_KEY);
      return saved ? JSON.parse(saved).muted === true : false;
    } catch {
      return false;
    }
  });
  const [usingCustomFile, setUsingCustomFile] = useState(false);
  const [currentTrack, setCurrentTrack] = useState('main');

  const audioRef = useRef(null);
  const tracksRef = useRef({ main: null, special: null });
  const fadeTimerRef = useRef(null);
  const trackRef = useRef('main');
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const getOrCreateTrackAudio = useCallback((track) => {
    const existing = tracksRef.current[track];
    if (existing) return existing;

    const path = track === 'special' ? SPECIAL_AUDIO_PATH : MAIN_AUDIO_PATH;
    const audio = new Audio(path);
    audio.dataset.track = track;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.65;
    tracksRef.current[track] = audio;
    return audio;
  }, []);

  // Preload main track immediately on mount, then special track in the background
  useEffect(() => {
    const mainAudio = getOrCreateTrackAudio('main');
    mainAudio.load();

    let specialLoaded = false;
    const preloadSpecial = () => {
      if (specialLoaded) return;
      specialLoaded = true;
      const specialAudio = getOrCreateTrackAudio('special');
      specialAudio.load();
    };

    mainAudio.addEventListener('canplaythrough', preloadSpecial, { once: true });
    const fallbackTimer = setTimeout(preloadSpecial, 1500);

    return () => {
      mainAudio.removeEventListener('canplaythrough', preloadSpecial);
      clearTimeout(fallbackTimer);
    };
  }, [getOrCreateTrackAudio]);

  const webAudioRef = useRef({
    ctx: null,
    masterGain: null,
    delay: null,
    schedulerId: null,
    chordIdx: 0,
    noteIdx: 0,
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(
        SESSION_PREF_KEY,
        JSON.stringify({ playing: isPlaying, muted: isMuted })
      );
    } catch {
      // Ignore storage errors.
    }
  }, [isPlaying, isMuted]);

  const stopSynth = useCallback(() => {
    const wa = webAudioRef.current;
    if (wa.schedulerId) {
      clearInterval(wa.schedulerId);
      wa.schedulerId = null;
    }
    if (wa.masterGain && wa.ctx) {
      const now = wa.ctx.currentTime;
      wa.masterGain.gain.cancelScheduledValues(now);
      wa.masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
  }, []);

  const playPianoNote = useCallback((ctx, dest, freq) => {
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 2.4);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.18, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 3.2);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(dest);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.3);
    osc2.stop(now + 3.3);
  }, []);

  const startSynth = useCallback(async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const wa = webAudioRef.current;
    if (!wa.ctx) {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      const delay = ctx.createDelay(1.0);
      const delayFeedback = ctx.createGain();

      delay.delayTime.setValueAtTime(0.36, ctx.currentTime);
      delayFeedback.gain.setValueAtTime(0.28, ctx.currentTime);
      delay.connect(delayFeedback);
      delayFeedback.connect(delay);

      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);
      delay.connect(masterGain);

      wa.ctx = ctx;
      wa.masterGain = masterGain;
      wa.delay = delay;
    }

    if (wa.ctx.state === 'suspended') await wa.ctx.resume();

    const now = wa.ctx.currentTime;
    wa.masterGain.gain.cancelScheduledValues(now);
    wa.masterGain.gain.setTargetAtTime(isMutedRef.current ? 0.0001 : 0.42, now, 0.55);

    if (wa.schedulerId) clearInterval(wa.schedulerId);

    const tick = () => {
      if (!wa.ctx || wa.ctx.state !== 'running') return;
      const chord = PIANO_CHORDS[wa.chordIdx % PIANO_CHORDS.length];
      const freq = chord[wa.noteIdx % chord.length];
      playPianoNote(wa.ctx, wa.delay, freq);
      playPianoNote(wa.ctx, wa.masterGain, freq);

      wa.noteIdx += 1;
      if (wa.noteIdx >= chord.length) {
        wa.noteIdx = 0;
        wa.chordIdx = (wa.chordIdx + 1) % PIANO_CHORDS.length;
      }
    };

    tick();
    wa.schedulerId = setInterval(tick, 680);
  }, [playPianoNote]);

  const fadeHtmlAudio = useCallback((audio, targetVol, onDone) => {
    if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
    const step = 0.05;

    fadeTimerRef.current = setInterval(() => {
      const diff = targetVol - audio.volume;
      if (Math.abs(diff) <= step) {
        audio.volume = targetVol;
        clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
        onDone?.();
      } else {
        audio.volume = Math.max(
          0,
          Math.min(1, audio.volume + Math.sign(diff) * step)
        );
      }
    }, 45);
  }, []);

  const playTrack = useCallback(async (track) => {
    trackRef.current = track;
    setCurrentTrack(track);

    // Stop the synthesized fallback before switching to a file.
    stopSynth();
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }

    try {
      const prevAudio = audioRef.current;
      const audio = getOrCreateTrackAudio(track);

      if (prevAudio && prevAudio !== audio) {
        prevAudio.pause();
        prevAudio.currentTime = 0;
      }

      audioRef.current = audio;
      audio.muted = isMutedRef.current;
      audio.volume = isMutedRef.current ? 0 : 0.65;
      await audio.play();
      setUsingCustomFile(true);
      setIsPlaying(true);
    } catch {
      // If the requested file is missing or cannot play, use the built-in piano.
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setUsingCustomFile(false);
      await startSynth();
      setIsPlaying(true);
    }
  }, [getOrCreateTrackAudio, startSynth, stopSynth]);

  const startMusic = useCallback(async () => {
    if (isPlaying) return;
    await playTrack(trackRef.current);
  }, [isPlaying, playTrack]);

  const switchToSpecialMusic = useCallback(async () => {
    // This intentionally starts the special track even if the main player was paused.
    await playTrack('special');
  }, [playTrack]);

  const pauseMusic = useCallback(() => {
    if (!isPlaying) return;

    if (usingCustomFile && audioRef.current) {
      fadeHtmlAudio(audioRef.current, 0, () => audioRef.current?.pause());
    } else {
      stopSynth();
    }
    setIsPlaying(false);
  }, [fadeHtmlAudio, isPlaying, stopSynth, usingCustomFile]);

  const togglePlay = useCallback(() => {
    if (isPlaying) pauseMusic();
    else startMusic();
  }, [isPlaying, pauseMusic, startMusic]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (usingCustomFile && audioRef.current) {
        audioRef.current.muted = next;
        audioRef.current.volume = next ? 0 : 0.65;
      } else if (webAudioRef.current.masterGain && webAudioRef.current.ctx) {
        const now = webAudioRef.current.ctx.currentTime;
        webAudioRef.current.masterGain.gain.cancelScheduledValues(now);
        webAudioRef.current.masterGain.gain.setTargetAtTime(
          next || !isPlaying ? 0.0001 : 0.42,
          now,
          0.15
        );
      }
      return next;
    });
  }, [isPlaying, usingCustomFile]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      stopSynth();
      Object.values(tracksRef.current).forEach((trackAudio) => {
        if (trackAudio) trackAudio.pause();
      });
      if (webAudioRef.current.ctx) {
        webAudioRef.current.ctx.close().catch(() => {});
      }
    };
  }, [stopSynth]);

  return {
    isPlaying,
    isMuted,
    currentTrack,
    togglePlay,
    toggleMute,
    startMusic,
    switchToSpecialMusic,
  };
}

export default function MusicPlayer({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
  currentTrack = 'main',
}) {
  const trackLabel = currentTrack === 'special' ? 'Our Special Song' : 'Main Agar Kahoon';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2.5 rounded-full glass-card px-3 py-2 shadow-2xl"
      role="region"
      aria-label="Background music player"
    >
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-pink-500/40 via-purple-500/40 to-amber-300/40 border border-pink-200/30 ${
          isPlaying ? 'animate-spin-slow animate-pulse-glow' : ''
        }`}
        aria-hidden="true"
      >
        <Disc3 className="h-5 w-5 text-pink-100" />
      </div>

      <div className="hidden sm:flex flex-col pr-1">
        <span className="text-[11px] font-medium tracking-wide text-pink-100/90 flex items-center gap-1">
          <Music className="h-3 w-3 text-pink-300" />
          {trackLabel}
        </span>
        <div className="mt-1 flex items-end gap-0.5 h-2.5" aria-hidden="true">
          {[0.4, 0.9, 0.6, 1, 0.5].map((h, i) => (
            <motion.span
              key={i}
              className="w-0.5 rounded-full bg-gradient-to-t from-pink-400 to-amber-200"
              animate={
                isPlaying && !isMuted
                  ? { height: ['25%', `${h * 100}%`, '30%'] }
                  : { height: '25%' }
              }
              transition={{
                duration: 0.7 + i * 0.12,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-pink-400/90 to-rose-300/90 text-[#190a24] shadow-md transition hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 cursor-pointer"
      >
        {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-pink-100 border border-white/15 transition hover:bg-white/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 cursor-pointer"
      >
        {isMuted ? <VolumeX className="h-4 w-4 text-rose-300" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </motion.div>
  );
}
