
import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StarryBackground from './components/StarryBackground.jsx';
import FireworksCanvas from './components/FireworksCanvas.jsx';
import MusicPlayer, { useRomanticAudio } from './components/MusicPlayer.jsx';
import OpeningScreen from './components/OpeningScreen.jsx';
import HeroSection from './components/HeroSection.jsx';
import LoveLetterSection from './components/LoveLetterSection.jsx';
import SpecialReasonsSection from './components/SpecialReasonsSection.jsx';
import LittleUniverseSection from './components/LittleUniverseSection.jsx';
import Wish2027Section from './components/Wish2027Section.jsx';
import FinalSurpriseSection from './components/FinalSurpriseSection.jsx';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const fireworksRef = useRef(null);

  const {
    isPlaying,
    isMuted,
    togglePlay,
    toggleMute,
    startMusic,
    switchToSpecialMusic,
    currentTrack,
  } = useRomanticAudio();

  useEffect(() => {
    const checkViewport = () => {
      setLowPower(window.innerWidth < 640);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);

    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const handleOpenSurprise = () => {
    startMusic();

    setTimeout(() => {
      setOpened(true);
      setTimeout(() => fireworksRef.current?.burst(4), 350);
    }, 650);
  };

  const handleBurstFireworks = (count = 3) => {
    fireworksRef.current?.burst(count);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#020106] text-[#f7eef2]">
      <StarryBackground lowPower={lowPower} />

      <FireworksCanvas
        ref={fireworksRef}
        active={opened}
        celebratory={opened}
        lowPower={lowPower}
      />

      <AnimatePresence mode="wait">
        {!opened ? (
          <OpeningScreen
            key="opening"
            onOpen={handleOpenSurprise}
          />
        ) : (
          <motion.main
            key="main-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="relative z-20"
          >
            <HeroSection onBurstFireworks={handleBurstFireworks} />
            <LoveLetterSection />
            <SpecialReasonsSection />
            <LittleUniverseSection />
            <Wish2027Section />

            <FinalSurpriseSection
              onSwitchToSpecialMusic={switchToSpecialMusic}
              onTriggerFireworks={handleBurstFireworks}
            />
          </motion.main>
        )}
      </AnimatePresence>

      <MusicPlayer
        isPlaying={isPlaying}
        isMuted={isMuted}
        currentTrack={currentTrack}
        onTogglePlay={togglePlay}
        onToggleMute={toggleMute}
      />
    </div>
  );
}
