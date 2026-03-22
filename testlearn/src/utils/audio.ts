import { useGameStore } from '../store/gameStore';

class AudioManager {
  private music: HTMLAudioElement | null = null;
  private sfx: Record<string, HTMLAudioElement> = {};

  constructor() {
    if (typeof window !== 'undefined') {
      this.music = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
      this.music.loop = true;
      
      this.sfx = {
        correct: new Audio('https://www.soundjay.com/buttons/sounds/button-3.mp3'),
        levelUp: new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3'),
        click: new Audio('https://www.soundjay.com/buttons/sounds/button-16.mp3'),
        upgrade: new Audio('https://www.soundjay.com/misc/sounds/magic-chime-01.mp3'),
        error: new Audio('https://www.soundjay.com/buttons/sounds/button-10.mp3'),
      };
    }
  }

  playMusic() {
    if (!this.music) return;
    const { isMuted, musicVolume } = useGameStore.getState();
    if (isMuted) return;
    
    this.music.volume = musicVolume;
    this.music.play().catch(e => console.log("Music play blocked by browser", e));
  }

  stopMusic() {
    this.music?.pause();
  }

  updateMusicVolume(volume: number) {
    if (this.music) this.music.volume = volume;
  }

  playSfx(name: keyof typeof this.sfx) {
    const { isMuted, sfxVolume } = useGameStore.getState();
    if (isMuted) return;

    const sound = this.sfx[name];
    if (sound) {
      sound.volume = sfxVolume;
      sound.currentTime = 0;
      sound.play().catch(e => console.log("SFX play blocked", e));
    }
  }
}

export const audioManager = new AudioManager();
