import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';

interface JoJoSkillPlayerProps {
  isActive: boolean;
  isCooldownActive?: boolean;
  videoId: string;
  startSeconds?: number;
  duration: number;
  onEffectStart?: () => void;
  onEffectEnd: () => void;
  overlayColor?: string;
  id: string;
  skillId?: string; // Added to identify specific skill animations
  isPersistent?: boolean;
}

export const JoJoSkillPlayer: React.FC<JoJoSkillPlayerProps> = ({ 
  isActive, 
  isCooldownActive = false,
  videoId, 
  startSeconds = 0, 
  duration, 
  onEffectStart, 
  onEffectEnd,
  overlayColor = 'rgba(255, 255, 255, 0.2)',
  id,
  skillId,
  isPersistent = false
}) => {
  const { isMuted, sfxVolume } = useGameStore();
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [showEffect, setShowEffect] = useState(false);

  useEffect(() => {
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
      
      playerRef.current = new window.YT.Player(id, {
        height: '0',
        width: '0',
        videoId: videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          mute: 0,
          start: startSeconds,
          loop: 0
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
      }
    };
    document.addEventListener('click', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [id, videoId, startSeconds]);

  useEffect(() => {
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(isMuted ? 0 : sfxVolume * 100);
    }
  }, [isMuted, sfxVolume]);

  useEffect(() => {
    if (isActive || isCooldownActive) {
      setShowEffect(true);
      
      if (isActive) {
        if (isReady && playerRef.current && playerRef.current.playVideo) {
          playerRef.current.seekTo(startSeconds);
          playerRef.current.playVideo();
        }
        
        if (onEffectStart) {
          setTimeout(onEffectStart, 100);
        }

        const timer = setTimeout(() => {
          if (!isPersistent) {
            onEffectEnd();
            setShowEffect(false);
          }
        }, duration);

        return () => clearTimeout(timer);
      }
    } else {
      setShowEffect(false);
    }
  }, [isActive, isCooldownActive, isReady, duration, startSeconds, onEffectStart, onEffectEnd, isPersistent]);
  
  // Helper to render skill-specific animations
  const renderSkillAnimation = () => {
    switch (skillId) {
      case 'eff2': // Bites the Dust - VHS Rewind
        return (
          <div className="absolute inset-0 overflow-hidden">
            {/* VHS Scanlines & Noise */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-screen animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent bg-[length:100%_4px] animate-[scanline_0.2s_linear_infinite]" />
            {/* Rewind Icon */}
            <motion.div 
              initial={{ opacity: 0, scale: 2 }}
              animate={{ opacity: [0, 1, 0], scale: [2, 1.5, 2] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute top-10 right-10 text-white font-mono text-4xl font-black italic flex items-center gap-2"
            >
              <div className="w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-white border-b-[15px] border-b-transparent" />
              <div className="w-0 h-0 border-t-[15px] border-t-transparent border-r-[25px] border-r-white border-b-[15px] border-b-transparent" />
              REWIND
            </motion.div>
          </div>
        );
      case 'eff3': // King Crimson - Glass Shatter
        return (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay" />
            {/* Shatter fragments */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, rotate: 0 }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  scale: [0, 2, 3], 
                  rotate: [0, 90, 180],
                  x: (Math.random() - 0.5) * 1000,
                  y: (Math.random() - 0.5) * 1000
                }}
                transition={{ duration: 0.8, delay: i * 0.05 }}
                className="absolute top-1/2 left-1/2 w-40 h-40 bg-white/10 backdrop-blur-md"
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
              />
            ))}
          </div>
        );
      case 'eff4': // GER - Return to Zero (Golden Particles)
        return (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent" />
            {[...Array(40)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: '110vh', x: Math.random() * 100 + 'vw', opacity: 0 }}
                animate={{ y: '-10vh', opacity: [0, 1, 0] }}
                transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
                className="absolute w-1 h-1 bg-yellow-400 rounded-full shadow-[0_0_10px_#facc15]"
              />
            ))}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-radial-gradient from-yellow-500/20 to-transparent"
            />
          </div>
        );
      case 'spd2': // The Hand - Space Scrape
        return (
          <div className="absolute inset-0 overflow-hidden">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-y-0 w-20 bg-blue-500 shadow-[0_0_50px_#3b82f6] z-20"
            />
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-black z-10"
            />
          </div>
        );
      case 'spd3': // Made in Heaven - Acceleration
        return (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-white/5" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.1)_50%,transparent_100%)] bg-[length:200%_100%] animate-[speed_0.5s_linear_infinite]" />
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 0.1, repeat: Infinity }}
              className="absolute inset-0 border-[20px] border-white/10"
            />
          </div>
        );
      case 'knw3': // Heaven's Door - Book Pages
        return (
          <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ rotateY: 0, x: 0 }}
                animate={{ rotateY: -180, x: -100 }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                className="absolute w-64 h-80 bg-white/90 border border-gray-300 shadow-2xl origin-left"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="p-6 space-y-4">
                  <div className="h-2 w-full bg-gray-200 rounded" />
                  <div className="h-2 w-3/4 bg-gray-200 rounded" />
                  <div className="h-2 w-full bg-gray-200 rounded" />
                </div>
              </motion.div>
            ))}
          </div>
        );
      case 'knw2': // Hermit Purple - Vines
        return (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: '40%' }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute w-8 bg-purple-600/40 border-x-2 border-purple-400/50"
                style={{ 
                  top: i < 2 ? 0 : 'auto', 
                  bottom: i >= 2 ? 0 : 'auto',
                  left: i % 2 === 0 ? 0 : 'auto',
                  right: i % 2 !== 0 ? 0 : 'auto',
                  borderRadius: '0 0 20px 20px'
                }}
              >
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(168,85,247,0.2)_10px,rgba(168,85,247,0.2)_20px)]" />
              </motion.div>
            ))}
          </div>
        );
      default:
        return (
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              filter: ['blur(0px)', 'blur(5px)', 'blur(0px)']
            }}
            transition={{ duration: 1, repeat: 0 }}
            className="absolute inset-0 bg-white/5 mix-blend-overlay"
          />
        );
    }
  };

  return (
    <>
      <div className="hidden">
        <div id={id}></div>
      </div>

      <AnimatePresence>
        {showEffect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] pointer-events-none"
            style={{ backgroundColor: overlayColor }}
          >
            {renderSkillAnimation()}
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        @keyframes scanline {
          from { background-position: 0 0; }
          to { background-position: 0 100%; }
        }
        @keyframes speed {
          from { background-position: 200% 0; }
          to { background-position: -200% 0; }
        }
      `}</style>
    </>
  );
};
