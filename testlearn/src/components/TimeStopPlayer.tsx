import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';

interface TimeStopPlayerProps {
  isActive: boolean;
  onStart: () => void;
  onEnd: () => void;
}

export const TimeStopPlayer: React.FC<TimeStopPlayerProps> = ({ isActive, onStart, onEnd }) => {
  const { isMuted, sfxVolume } = useGameStore();
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showInitialPulse, setShowInitialPulse] = useState(false);
  const [showEndPulse, setShowEndPulse] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Load YouTube IFrame API if not loaded
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initPlayer();
      };
    } else {
      initPlayer();
    }

    function initPlayer() {
      if (playerRef.current) return;
      
      playerRef.current = new window.YT.Player('time-stop-player', {
        height: '0',
        width: '0',
        videoId: 'sGEIRasPwaw',
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          mute: 0,
          start: 0
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(isMuted ? 0 : sfxVolume * 100);
            setIsReady(true);
          }
        }
      });
    }

    const handleFirstInteraction = () => {
      if (playerRef.current && playerRef.current.playVideo) {
        // Prime the player: play and immediately pause
        // This helps bypass autoplay restrictions and pre-buffers
        playerRef.current.mute();
        playerRef.current.playVideo();
        setTimeout(() => {
          if (playerRef.current && playerRef.current.pauseVideo) {
            playerRef.current.pauseVideo();
            playerRef.current.unMute();
            playerRef.current.setVolume(isMuted ? 0 : sfxVolume * 100);
          }
        }, 100);
        
        document.removeEventListener('click', handleFirstInteraction);
        document.removeEventListener('keydown', handleFirstInteraction);
      }
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('keydown', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(isMuted ? 0 : sfxVolume * 100);
    }
  }, [isMuted, sfxVolume]);

  useEffect(() => {
    console.log("TimeStopPlayer isActive changed:", isActive);
    if (isActive) {
        setShowInitialPulse(true);
        setShowEndPulse(false);
        setTimeout(() => setShowInitialPulse(false), 400);
  
        if (isReady && playerRef.current && playerRef.current.playVideo) {
          // Start video at 1 second
          playerRef.current.seekTo(1);
          playerRef.current.playVideo();
          playerRef.current.unMute();
          
          // Trigger freeze almost instantly with the animation burst
          const effectStartTimeout = setTimeout(() => {
            onStart();
          }, 100);
  
          // End the time stop effect after 14 seconds (reaches 15s mark of music)
          const effectEndTimeout = setTimeout(() => {
            console.log("TimeStopPlayer effectEndTimeout triggered");
            setShowEndPulse(true);
            setTimeout(() => {
              console.log("TimeStopPlayer calling onEnd");
              onEnd();
            }, 500);
          }, 14000);
  
          // Cleanup timeouts if isActive changes
          return () => {
            clearTimeout(effectStartTimeout);
            clearTimeout(effectEndTimeout);
          };
        } else {
          // Fallback if player not ready
          const fallbackStart = setTimeout(() => onStart(), 100);
          const fallbackEnd = setTimeout(() => {
            setShowEndPulse(true);
            setTimeout(() => onEnd(), 500);
          }, 14000);
  
          return () => {
            clearTimeout(fallbackStart);
            clearTimeout(fallbackEnd);
          };
        }
      }
    }, [isActive, isReady, onStart, onEnd]);

  return (
    <>
      <div ref={containerRef} className="hidden">
        <div id="time-stop-player"></div>
      </div>

      {/* --- START EFFECTS (5) --- */}
      <AnimatePresence>
        {showInitialPulse && (
          <>
            {/* 1. Zoom Blur Start */}
            <motion.div
              initial={{ opacity: 0, scale: 1, filter: 'blur(0px)' }}
              animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1], filter: ['blur(0px)', 'blur(15px)', 'blur(0px)'] }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[9999] bg-white/20 pointer-events-none"
            />
            {/* 2. Shockwave Start */}
            <motion.div
              initial={{ scale: 0, opacity: 1, border: '6px solid white' }}
              animate={{ scale: 10, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full z-[9998] pointer-events-none"
            />
            {/* 3. Glitch Shift Start */}
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: [-30, 30, -15, 15, 0] }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[9997] bg-white/10 mix-blend-overlay pointer-events-none"
            />
            {/* 4. Particle Burst Start */}
            <div className="fixed inset-0 z-[9996] pointer-events-none overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ x: '50vw', y: '50vh', opacity: 1, scale: 1 }}
                  animate={{ 
                    x: `${50 + (Math.random() - 0.5) * 100}vw`, 
                    y: `${50 + (Math.random() - 0.5) * 100}vh`,
                    opacity: 0,
                    scale: 0
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute w-2 h-2 bg-white rounded-full blur-[1px]"
                />
              ))}
            </div>
            {/* 5. Color Drain Start (Handled by global grayscale in App.tsx, but adding a quick overlay here) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 1 }}
              className="fixed inset-0 z-[9995] bg-black pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>

      {/* --- END EFFECTS (5) --- */}
      <AnimatePresence>
        {showEndPulse && (
          <>
            {/* 1. Reverse Shockwave End */}
            <motion.div
              initial={{ scale: 4, opacity: 0, border: '4px solid white' }}
              animate={{ scale: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeIn" }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full z-[9999] pointer-events-none"
            />
            {/* 2. Screen Shake End */}
            <motion.div
              initial={{ x: 0, y: 0 }}
              animate={{ x: [-10, 10, -5, 5, 0], y: [-5, 5, -2, 2, 0] }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 z-[9998] pointer-events-none"
            />
            {/* 4. Zoom Out End */}
            <motion.div
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 z-[9996] pointer-events-none"
            />
          </>
        )}
      </AnimatePresence>

      {/* --- ACTIVE EFFECTS (STILL) --- */}
      {/* 1. Vignette Effect */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9990] pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,0.8)]"
          />
        )}
      </AnimatePresence>

      {/* 2. Scanlines */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9991] pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"
          />
        )}
      </AnimatePresence>

      {/* 3. Chromatic Aberration */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            animate={{ 
              opacity: [0, 0.05, 0],
              scale: [1, 1.01, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="fixed inset-0 z-[9992] pointer-events-none bg-white/5 mix-blend-screen"
          />
        )}
      </AnimatePresence>

      {/* 4. Floating Frozen Particles */}
      <AnimatePresence>
        {isActive && (
          <div className="fixed inset-0 z-[9993] pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * 100 + "vw", 
                  y: Math.random() * 100 + "vh",
                  opacity: 0,
                  scale: 0
                }}
                animate={{ 
                  opacity: 0.4,
                  scale: Math.random() * 2 + 1
                }}
                exit={{ opacity: 0, scale: 0 }}
                className="absolute w-1 h-1 bg-white rounded-full blur-[1px]"
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 5. Faint Clock Face REMOVED */}
    </>
  );
};
