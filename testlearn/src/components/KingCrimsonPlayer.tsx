import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/gameStore';
import { motion, AnimatePresence } from 'motion/react';

interface KingCrimsonPlayerProps {
  isActive: boolean;
  onStart: () => void;
  onEnd: () => void;
}

export const KingCrimsonPlayer: React.FC<KingCrimsonPlayerProps> = ({ isActive, onStart, onEnd }) => {
  const { isMuted, sfxVolume } = useGameStore();
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [showEffect, setShowEffect] = useState(false);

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
      
      playerRef.current = new window.YT.Player('king-crimson-player', {
        height: '0',
        width: '0',
        videoId: '0WoBJmO_8pc',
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
    };
  }, []);

  useEffect(() => {
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(isMuted ? 0 : sfxVolume * 100);
    }
  }, [isMuted, sfxVolume]);

  useEffect(() => {
    if (isActive) {
      setShowEffect(true);
      onStart();
      
      if (isReady && playerRef.current && playerRef.current.playVideo) {
        playerRef.current.seekTo(0);
        playerRef.current.playVideo();
      }

      // King Crimson effect is usually quick (time skip)
      // Let's make it last 3 seconds for the visual effect
      const timer = setTimeout(() => {
        setShowEffect(false);
        onEnd();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isActive, isReady, onStart, onEnd]);

  return (
    <>
      <div ref={containerRef} className="hidden">
        <div id="king-crimson-player"></div>
      </div>

      <AnimatePresence>
        {showEffect && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center overflow-hidden"
          >
            {/* Red glitch overlay */}
            <motion.div 
              animate={{ 
                opacity: [0.2, 0.5, 0.2],
                x: [-10, 10, -5, 5, 0],
                filter: ['hue-rotate(0deg)', 'hue-rotate(45deg)', 'hue-rotate(0deg)']
              }}
              transition={{ duration: 0.1, repeat: Infinity }}
              className="absolute inset-0 bg-red-900/40 mix-blend-overlay"
            />
            
            {/* Shattering effect */}
            <div className="absolute inset-0">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    opacity: 0, 
                    scale: 0,
                    rotate: Math.random() * 360,
                    x: (Math.random() - 0.5) * 100 + 'vw',
                    y: (Math.random() - 0.5) * 100 + 'vh'
                  }}
                  animate={{ 
                    opacity: [0, 1, 0],
                    scale: [0, 2, 0],
                    x: (Math.random() - 0.5) * 200 + 'vw',
                    y: (Math.random() - 0.5) * 200 + 'vh'
                  }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="absolute w-64 h-64 bg-red-500/20 backdrop-blur-sm border border-red-400/30"
                  style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
                />
              ))}
            </div>

            {/* Central "Skip" text */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.5, 1], opacity: [0, 1, 0] }}
              transition={{ duration: 1 }}
              className="relative z-10 text-8xl font-black text-red-500 italic tracking-tighter"
            >
              TIME SKIP
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
