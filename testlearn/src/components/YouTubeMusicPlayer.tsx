import React, { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

interface YouTubeMusicPlayerProps {
  isActive?: boolean;
  videoId: string;
  id?: string;
  startSeconds?: number;
  loopStartSeconds?: number;
}

export const YouTubeMusicPlayer: React.FC<YouTubeMusicPlayerProps> = ({ 
  isActive = false, 
  videoId, 
  id = 'youtube-player', 
  startSeconds = 0,
  loopStartSeconds = 0
}) => {
  const { isMuted, musicVolume } = useGameStore();
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load YouTube IFrame API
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
      if (playerRef.current) {
        playerRef.current.destroy();
      }
      
      playerRef.current = new window.YT.Player(id, {
        height: '0',
        width: '0',
        videoId: videoId,
        playerVars: {
          autoplay: 1,
          loop: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          mute: 0,
          start: startSeconds,
          origin: window.location.origin
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(isMuted ? 0 : musicVolume * 100);
            if (isActive && !isMuted) {
              event.target.playVideo();
            } else {
              event.target.pauseVideo();
            }
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.ENDED) {
              event.target.seekTo(loopStartSeconds);
              event.target.playVideo();
            }
            // If it's supposed to be playing but paused, try to play again
            if (event.data === window.YT.PlayerState.PAUSED && isActive && !isMuted) {
              event.target.playVideo();
            }
          }
        }
      });
    }

    const handleFirstInteraction = () => {
      if (playerRef.current && playerRef.current.playVideo && isActive && !isMuted) {
        playerRef.current.playVideo();
        // Remove listener after first play attempt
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
      }
    };
  }, []);

  useEffect(() => {
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(isMuted ? 0 : musicVolume * 100);
      if (isMuted || !isActive) {
        playerRef.current.pauseVideo();
      } else {
        // Seek to start position if it was paused and now active
        if (playerRef.current.getPlayerState() !== window.YT.PlayerState.PLAYING) {
          playerRef.current.seekTo(startSeconds);
          playerRef.current.playVideo();
        }
      }
    }
  }, [isMuted, musicVolume, isActive, startSeconds]);

  return (
    <div ref={containerRef} className="hidden">
      <div id={id}></div>
    </div>
  );
};
