import { useState, useEffect, useCallback } from 'react';
import { useGameStore, PERKS } from './store/gameStore';
import { ALL_LESSONS, CATEGORIES, Lesson, Quiz } from './data/lessons';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import SortVisualizer from './components/SortVisualizer';
import GraphVisualizer from './components/GraphVisualizer';
import PrefixSumVisualizer from './components/PrefixSumVisualizer';
import FrequencyVisualizer from './components/FrequencyVisualizer';
import SearchVisualizer from './components/SearchVisualizer';
import DragDropCode from './components/DragDropCode';
import LoadingScreen from './components/LoadingScreen';
import Onboarding from './components/Onboarding';
import MainMenu from './components/MainMenu';
import Roadmap from './components/Roadmap';
import { Code2, Trophy, Star, Zap, CheckCircle2, Play, ChevronRight, BookOpen, Brain, Terminal, Menu, X, HelpCircle, Lightbulb, Flame, ArrowLeft, Eye, Settings, Volume2, VolumeX, Calendar, Gift, GitBranch, Timer, RotateCcw, Check, Info, Code } from 'lucide-react';
import { audioManager } from './utils/audio';
import Editor from '@monaco-editor/react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

import { PerkSpin } from './components/PerkSpin';
import { PerkInventory } from './components/PerkInventory';
import { SkillTree } from './components/SkillTree';
import { JoJoSkillPlayer } from './components/effects/JoJoSkillPlayer';

type ViewState = 'loading' | 'onboarding' | 'menu' | 'roadmap' | 'lesson' | 'perks' | 'skillTree';

import { Header } from './components/Header';
import { YouTubeMusicPlayer } from './components/YouTubeMusicPlayer';
import { TimeStopPlayer } from './components/TimeStopPlayer';
import { KingCrimsonPlayer } from './components/KingCrimsonPlayer';
import { ALL_SKILLS } from './data/skills';

const LOADING_TIPS = [
  "C++ được phát triển bởi Bjarne Stroustrup tại Bell Labs.",
  "Dấu chấm phẩy (;) là bắt buộc sau mỗi câu lệnh trong C++.",
  "Hàm main() là điểm bắt đầu của mọi chương trình C++.",
  "Sử dụng 'endl' để xuống dòng và xóa bộ đệm (flush buffer).",
  "Biến 'int' dùng để lưu trữ số nguyên, 'double' dùng cho số thực.",
  "Mảng trong C++ luôn bắt đầu từ chỉ số 0.",
  "Đệ quy là khi một hàm tự gọi chính nó.",
  "Luôn giải phóng bộ nhớ động để tránh rò rỉ bộ nhớ.",
  "C++ là ngôn ngữ nền tảng của nhiều game engine nổi tiếng như Unreal Engine.",
  "Học C++ giúp bạn hiểu sâu hơn về cách máy tính hoạt động."
];

export default function App() {
  const {
    userName, level, exp, maxExp, rank, streak, combo,
    completedLessons, completedQuizzes, completedPractices,
    showLevelUp, newPerk, closeLevelUpModal, addExp,
    markLessonCompleted, markQuizCompleted, markPracticeCompleted, checkStreak, isLessonFullyCompleted,
    isMuted, musicVolume, sfxVolume, toggleMute, setMusicVolume, setSfxVolume,
    dailyQuests, claimQuestReward,
    avatars, selectedAvatar, unlockedAvatars, achievements, selectAvatar, claimAchievementReward,
    lastDailyRewardDate, claimDailyReward,
    perks: ownedPerks, equippedPerks, toggleEquipPerk,
    setUserName, skillPoints, activatedSkills,
    isTimeStopSequenceActive, timeStopCooldown, setIsTimeStopSequenceActive, setTimeStopCooldown,
    isBitesTheDustActive, setIsBitesTheDustActive, bitesTheDustCooldown, setBitesTheDustCooldown,
    isKingCrimsonActive, setIsKingCrimsonActive, kingCrimsonCooldown, setKingCrimsonCooldown,
    isKingCrimsonSequenceActive, setIsKingCrimsonSequenceActive,
    isGERActive, setIsGERActive, gerCooldown, setGerCooldown,
    isHermitPurpleActive, setIsHermitPurpleActive, hermitPurpleCooldown, setHermitPurpleCooldown,
    isHeavensDoorActive, setIsHeavensDoorActive, heavensDoorCooldown, setHeavensDoorCooldown,
    isTheHandActive, setIsTheHandActive, theHandCooldown, setTheHandCooldown,
    isMadeInHeavenActive, setIsMadeInHeavenActive, madeInHeavenTimeLeft, setMadeInHeavenTimeLeft, madeInHeavenCooldown, setMadeInHeavenCooldown,
    isTimeFrozen, setIsTimeFrozen,
    hasSkill
  } = useGameStore();

  const [view, setView] = useState<ViewState>('loading');
  const [activeLessonId, setActiveLessonId] = useState<string>(ALL_LESSONS[0].id);
  const [activeTab, setActiveTab] = useState<'theory' | 'quiz' | 'practice'>('theory');
  const [activePracticeId, setActivePracticeId] = useState<string | null>(null);

  const [bossHealth, setBossHealth] = useState(100);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showDailyReward, setShowDailyReward] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60 * 60); // 60 minutes

  const [showExplanation, setShowExplanation] = useState(false);
  const [showSimpleExplanation, setShowSimpleExplanation] = useState(false);
  const [showRunOutput, setShowRunOutput] = useState(false);
  
  // Stable handlers for skill effects to prevent re-triggering on re-renders
  const handleKingCrimsonSequenceStart = useCallback(() => {}, []);
  const handleKingCrimsonSequenceEnd = useCallback(() => {
    setIsKingCrimsonSequenceActive(false);
    setIsKingCrimsonActive(true);
    setTimeout(() => setIsKingCrimsonActive(false), 3000);
  }, []);

  const handleTimeStopStart = useCallback(() => {
    console.log("Time Stop Start called");
    setIsTimeFrozen(true);
  }, []);
  const handleTimeStopEnd = useCallback(() => {
    console.log("Time Stop End called");
    setIsTimeFrozen(false);
    setIsTimeStopSequenceActive(false);
  }, [setIsTimeStopSequenceActive]);

  const handleBitesTheDustEnd = useCallback(() => setIsBitesTheDustActive(false), [setIsBitesTheDustActive]);
  const handleKingCrimsonEnd = useCallback(() => setIsKingCrimsonActive(false), [setIsKingCrimsonActive]);
  const handleGEREnd = useCallback(() => setIsGERActive(false), [setIsGERActive]);
  const handleHermitPurpleEnd = useCallback(() => setIsHermitPurpleActive(false), [setIsHermitPurpleActive]);
  const handleHeavensDoorEnd = useCallback(() => setIsHeavensDoorActive(false), [setIsHeavensDoorActive]);
  const handleTheHandEnd = useCallback(() => setIsTheHandActive(false), [setIsTheHandActive]);
  const handleMadeInHeavenEnd = useCallback(() => {
    setIsMadeInHeavenActive(false);
  }, [setIsMadeInHeavenActive]);

  // Reset states when lesson changes
  useEffect(() => {
    setShowExplanation(false);
    setShowSimpleExplanation(false);
    setShowRunOutput(false);
    setActiveTab('theory');
    setActivePracticeId(null);
    setTimeLeft(60 * 60); // Reset timer to 60 minutes
  }, [activeLessonId]);

  // Timer logic
  useEffect(() => {
    if (view !== 'lesson' || isTimeFrozen) return;
    
    let lastTime = Date.now();
    let accumulated = 0;

    const timer = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTime;
      lastTime = now;

      const currentMadeInHeavenTimeLeft = useGameStore.getState().madeInHeavenTimeLeft;
      const speedMultiplier = currentMadeInHeavenTimeLeft > 0 ? 3 : 1; // 3x speed

      accumulated += delta * speedMultiplier;

      if (accumulated >= 1000) {
        const ticks = Math.floor(accumulated / 1000);
        accumulated -= ticks * 1000;

        setTimeLeft((prev) => {
          if (prev <= ticks) {
            alert("Hết thời gian cho bài học này! Vui lòng thử lại.");
            return 60 * 60;
          }
          return prev - ticks;
        });
      }
    }, 50);

    return () => clearInterval(timer);
  }, [view, activeLessonId, isTimeFrozen]);

  useEffect(() => {
    if (madeInHeavenTimeLeft === 0 && isMadeInHeavenActive) {
      setIsMadeInHeavenActive(false);
    }
  }, [madeInHeavenTimeLeft, isMadeInHeavenActive, setIsMadeInHeavenActive]);

  // Cooldown logic
  useEffect(() => {
    let lastTime = Date.now();
    let accumulated = 0;
    let accumulatedReal = 0;

    const interval = setInterval(() => {
      const now = Date.now();
      const delta = now - lastTime;
      lastTime = now;

      const state = useGameStore.getState();
      const speedMultiplier = state.madeInHeavenTimeLeft > 0 ? 3 : 1;
      
      accumulated += delta * speedMultiplier;
      accumulatedReal += delta;

      if (accumulated >= 1000) {
        const ticks = Math.floor(accumulated / 1000);
        accumulated -= ticks * 1000;

        if (state.timeStopCooldown > 0) state.setTimeStopCooldown(prev => Math.max(0, prev - ticks));
        if (state.bitesTheDustCooldown > 0) state.setBitesTheDustCooldown(prev => Math.max(0, prev - ticks));
        if (state.kingCrimsonCooldown > 0) state.setKingCrimsonCooldown(prev => Math.max(0, prev - ticks));
        if (state.gerCooldown > 0) state.setGerCooldown(prev => Math.max(0, prev - ticks));
        if (state.hermitPurpleCooldown > 0) state.setHermitPurpleCooldown(prev => Math.max(0, prev - ticks));
        if (state.heavensDoorCooldown > 0) state.setHeavensDoorCooldown(prev => Math.max(0, prev - ticks));
        if (state.theHandCooldown > 0) state.setTheHandCooldown(prev => Math.max(0, prev - ticks));
      }

      if (accumulatedReal >= 1000) {
        const realTicks = Math.floor(accumulatedReal / 1000);
        accumulatedReal -= realTicks * 1000;

        if (state.madeInHeavenCooldown > 0) state.setMadeInHeavenCooldown(prev => Math.max(0, prev - realTicks));
        if (state.madeInHeavenTimeLeft > 0) state.setMadeInHeavenTimeLeft(prev => Math.max(0, prev - realTicks));
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const triggerSkill = (index: number) => {
    const state = useGameStore.getState();
    const skill = ALL_SKILLS[index];
    if (!skill || !state.activatedSkills.includes(skill.id)) return;

    const isGodMode = state.userName === 'TMkingreal';
    
    // Skill 1: Time Stop
    if (index === 0 && (state.timeStopCooldown === 0 || isGodMode) && !state.isTimeStopSequenceActive) {
      console.log("Activating Time Stop");
      audioManager.playSfx('click');
      state.setIsTimeStopSequenceActive(true);
      state.setTimeStopCooldown(120);
    }
    // Skill 2: Bites the Dust
    else if (index === 1 && (state.bitesTheDustCooldown === 0 || isGodMode) && !state.isBitesTheDustActive) {
      audioManager.playSfx('click');
      state.setIsBitesTheDustActive(true);
      state.setBitesTheDustCooldown(120);
    }
    // Skill 3: King Crimson
    else if (index === 2 && (state.kingCrimsonCooldown === 0 || isGodMode) && !state.isKingCrimsonSequenceActive) {
      audioManager.playSfx('click');
      state.setIsKingCrimsonSequenceActive(true);
      state.setKingCrimsonCooldown(180);
    }
    // Skill 4: GER
    else if (index === 3 && (state.gerCooldown === 0 || isGodMode) && !state.isGERActive) {
      audioManager.playSfx('click');
      state.setIsGERActive(true);
      state.setGerCooldown(300);
    }
    // Skill 5: Hermit Purple
    else if (index === 5 && (state.hermitPurpleCooldown === 0 || isGodMode) && !state.isHermitPurpleActive) {
      audioManager.playSfx('click');
      state.setIsHermitPurpleActive(true);
      state.setHermitPurpleCooldown(60);
    }
    // Skill 6: Heaven's Door
    else if (index === 6 && (state.heavensDoorCooldown === 0 || isGodMode) && !state.isHeavensDoorActive) {
      audioManager.playSfx('click');
      state.setIsHeavensDoorActive(true);
      state.setHeavensDoorCooldown(90);
    }
    // Skill 7: The Hand
    else if (index === 9 && (state.theHandCooldown === 0 || isGodMode) && !state.isTheHandActive) {
      audioManager.playSfx('click');
      state.setIsTheHandActive(true);
      state.setTheHandCooldown(120);
    }
    // Skill 8: Made in Heaven
    else if (index === 10 && (state.madeInHeavenCooldown === 0 || isGodMode) && !state.isMadeInHeavenActive) {
      audioManager.playSfx('click');
      state.setIsMadeInHeavenActive(true);
      state.setMadeInHeavenTimeLeft(120); // 2 minutes
      state.setMadeInHeavenCooldown(600);
    }
  };

  // Hotkey logic for skills in lesson view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (view === 'loading' || view === 'onboarding') return;

      // Prevent triggering skills when typing in inputs or the code editor
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.isContentEditable ||
        target.closest('.monaco-editor')
      ) {
        return;
      }

      const keyMap: Record<string, number> = {
        'e': 0, 'r': 1, 't': 2, 'y': 3, 'i': 5, 'o': 6, 'u': 9, 'p': 10,
        'E': 0, 'R': 1, 'T': 2, 'Y': 3, 'I': 5, 'O': 6, 'U': 9, 'P': 10
      };

      if (e.key in keyMap) {
        triggerSkill(keyMap[e.key]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [view]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Reset simple explanation when lesson changes
  useEffect(() => {
    setShowSimpleExplanation(false);
  }, [activeLessonId]);

  const [showPerkModal, setShowPerkModal] = useState(false);

  useEffect(() => {
    const today = new Date().toDateString();
    if (lastDailyRewardDate !== today && view === 'menu') {
      setShowDailyReward(true);
    }
  }, [lastDailyRewardDate, view]);

  useEffect(() => {
    checkStreak();
    if (userName === 'TMkingreal') {
      const allLessonIds = ALL_LESSONS.map(l => l.id);
      const allQuizIds = ALL_LESSONS.flatMap(l => l.quizzes?.map(q => q.id) || []);
      const allPracticeIds = ALL_LESSONS.flatMap(l => l.practices?.map(p => p.id) || []);
      const allPerkIds = PERKS.map(p => p.id);
      const allSkillIds = ALL_SKILLS.map(s => s.id);

      const needsUpdate = 
        level < 100000000 || 
        skillPoints < 1000000 || 
        completedLessons.length < allLessonIds.length ||
        completedQuizzes.length < allQuizIds.length ||
        completedPractices.length < allPracticeIds.length ||
        ownedPerks.length < allPerkIds.length ||
        activatedSkills.length < allSkillIds.length ||
        timeStopCooldown > 0;

      if (needsUpdate) {
        useGameStore.setState({ 
          level: 100000000,
          exp: 999999999999,
          skillPoints: 1000000,
          spins: 100000000,
          rank: 'Diamond',
          completedLessons: allLessonIds,
          completedQuizzes: allQuizIds,
          completedPractices: allPracticeIds,
          perks: allPerkIds,
          unlockedSkills: allSkillIds,
          activatedSkills: allSkillIds,
          timeStopCooldown: 0,
          streak: 999
        });
      }
    }
  }, [checkStreak, userName, level, skillPoints, completedLessons, completedQuizzes, completedPractices, ownedPerks, activatedSkills, timeStopCooldown]);

  useEffect(() => {
    // Music volume is handled by YouTubeMusicPlayer
  }, [musicVolume]);

  useEffect(() => {
    // Mute is handled by YouTubeMusicPlayer
  }, [isMuted]);

  useEffect(() => {
    if (showLevelUp) {
      audioManager.playSfx('levelUp');
    }
  }, [showLevelUp]);

  const activeLesson = ALL_LESSONS.find(l => l.id === activeLessonId) || ALL_LESSONS[0];

  const handleUnderstand = () => {
    if (!completedLessons.includes(activeLesson.id)) {
      audioManager.playSfx('correct');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
    markLessonCompleted(activeLesson.id);
    setActiveTab('quiz');
  };

  const handleNavigate = (newView: 'lesson' | 'roadmap' | 'perks') => {
    if (newView === 'lesson') {
      // Find the first uncompleted lesson
      const currentLessonIndex = ALL_LESSONS.findIndex(l => !isLessonFullyCompleted(l.id));
      const lessonToLoad = currentLessonIndex !== -1 ? ALL_LESSONS[currentLessonIndex] : ALL_LESSONS[ALL_LESSONS.length - 1];
      setActiveLessonId(lessonToLoad.id);
      setActiveTab('theory');
    }
    setView(newView);
  };

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button')) {
        audioManager.playSfx('click');
      }
    };
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  if (view === 'loading') {
    return <LoadingScreen onComplete={() => setView(userName ? 'menu' : 'onboarding')} />;
  }

  if (view === 'onboarding') {
    return <Onboarding onComplete={() => setView('menu')} />;
  }

  if (view === 'menu') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <Header />
        <div className="flex-1 flex overflow-hidden">
          <MainMenu 
            onStart={() => {
              const currentLessonIndex = ALL_LESSONS.findIndex(l => !isLessonFullyCompleted(l.id));
              const currentLesson = currentLessonIndex !== -1 ? ALL_LESSONS[currentLessonIndex] : ALL_LESSONS[ALL_LESSONS.length - 1];
              setActiveLessonId(currentLesson.id);
              setActiveTab('theory');
              setView('lesson');
            }} 
            onRoadmap={() => setView('roadmap')}
            onPerks={() => setView('perks')}
            onSkillTree={() => setView('skillTree')}
          />
        </div>
      </div>
    );
  }

  if (view === 'roadmap') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <Header />
        <div className="flex-1 flex overflow-hidden">
          <Roadmap 
            onBack={() => setView('menu')} 
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              setActiveTab('theory');
              setView('lesson');
            }} 
          />
        </div>
      </div>
    );
  }

  if (view === 'perks') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <YouTubeMusicPlayer isActive={true} videoId="aB_DbCpFvHA" id="yt-perks" startSeconds={7} loopStartSeconds={7} />
        <Header />
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#161b22]">
          <div className="flex items-center gap-4">
            <button onClick={() => setView('menu')} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Zap className="text-yellow-500" /> Hệ Thống Perk
            </h1>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Inventory */}
            <div className="lg:col-span-7">
              <PerkInventory />
            </div>

            {/* Right Column: Spin */}
            <div className="lg:col-span-5">
              <div className="sticky top-0">
                <PerkSpin />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'skillTree') {
    return (
      <div className="flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col">
        <YouTubeMusicPlayer isActive={true} videoId="gNdX7ed0IBE" id="yt-skilltree-full" startSeconds={24} loopStartSeconds={24} />
        <Header />
        <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#161b22]">
          <div className="flex items-center gap-4">
            <button onClick={() => setView('menu')} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl font-black text-white flex items-center gap-2">
              <Zap className="text-emerald-500" /> Skill Tree
            </h1>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-8">
          <SkillTree onClose={() => setView('menu')} />
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "flex h-screen bg-[#0d1117] text-gray-300 font-sans overflow-hidden flex-col transition-all duration-500",
      isTimeFrozen ? "grayscale contrast-125 brightness-75" : ""
    )}>
      <YouTubeMusicPlayer isActive={view === 'lesson' && activeTab === 'skillTree'} videoId="gNdX7ed0IBE" id="yt-skilltree-tab" startSeconds={24} loopStartSeconds={24} />
      <TimeStopPlayer 
        isActive={isTimeStopSequenceActive} 
        onStart={handleTimeStopStart}
        onEnd={handleTimeStopEnd} 
      />
      <KingCrimsonPlayer 
        isActive={isKingCrimsonSequenceActive} 
        onStart={handleKingCrimsonSequenceStart}
        onEnd={handleKingCrimsonSequenceEnd} 
      />

      {/* JoJo Skills Players */}
      <JoJoSkillPlayer 
        id="yt-bites-the-dust"
        skillId="eff2"
        isActive={isBitesTheDustActive}
        videoId="2HQuR4jCQTM"
        duration={5000}
        overlayColor="rgba(255, 0, 255, 0.1)"
        onEffectEnd={handleBitesTheDustEnd}
      />
      <JoJoSkillPlayer 
        id="yt-king-crimson"
        skillId="eff3"
        isActive={isKingCrimsonActive}
        isCooldownActive={kingCrimsonCooldown > 0}
        videoId="Nn_838W2g8U"
        duration={4000}
        overlayColor="rgba(255, 0, 0, 0.15)"
        onEffectEnd={handleKingCrimsonEnd}
      />
      <JoJoSkillPlayer 
        id="yt-ger"
        skillId="eff4"
        isActive={isGERActive}
        videoId="7zYk6nO2Xv0"
        duration={6000}
        overlayColor="rgba(255, 215, 0, 0.1)"
        onEffectEnd={handleGEREnd}
      />
      <JoJoSkillPlayer 
        id="yt-the-hand"
        skillId="spd2"
        isActive={isTheHandActive}
        isCooldownActive={theHandCooldown > 0}
        videoId="0_u6c0f-y-o"
        duration={3000}
        overlayColor="rgba(0, 0, 255, 0.1)"
        onEffectEnd={handleTheHandEnd}
      />
      <JoJoSkillPlayer 
        id="yt-made-in-heaven"
        skillId="spd3"
        isActive={isMadeInHeavenActive}
        videoId="VpFMwXjKmE0"
        duration={8000}
        overlayColor="transparent"
        onEffectEnd={handleMadeInHeavenEnd}
      />
      <JoJoSkillPlayer 
        id="yt-heavens-door"
        skillId="knw3"
        isActive={isHeavensDoorActive}
        videoId="7zYk6nO2Xv0"
        duration={4000}
        overlayColor="rgba(255, 255, 255, 0.1)"
        onEffectEnd={handleHeavensDoorEnd}
      />
      <JoJoSkillPlayer 
        id="yt-hermit-purple"
        skillId="knw2"
        isActive={isHermitPurpleActive}
        isCooldownActive={hermitPurpleCooldown > 0}
        videoId="7zYk6nO2Xv0"
        duration={4000}
        overlayColor="rgba(128, 0, 128, 0.1)"
        onEffectEnd={handleHermitPurpleEnd}
      />

      <Header />
      <div className="flex-1 flex overflow-hidden">
        {/* MAIN CONTENT FOR LESSON */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* Top Navigation */}
          <div className="flex items-center justify-between border-b border-gray-800 bg-[#161b22] px-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setView('menu')} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <div className="flex overflow-x-auto">
                <button
                  data-tab="theory"
                  onClick={() => setActiveTab('theory')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'theory' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <BookOpen size={16} /> Lý thuyết
                </button>
                <button
                  data-tab="quiz"
                  onClick={() => setActiveTab('quiz')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'quiz' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <Brain size={16} /> Trắc nghiệm
                </button>
                <button
                  data-tab="practice"
                  onClick={() => setActiveTab('practice')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'practice' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <Terminal size={16} /> Thực hành
                </button>
                <button
                  data-tab="skillTree"
                  onClick={() => setActiveTab('skillTree')}
                  className={cn("px-6 py-4 text-sm font-medium flex items-center gap-2 border-b-2 transition-colors", activeTab === 'skillTree' ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-gray-200")}
                >
                  <GitBranch size={16} /> Skill Tree
                </button>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4 font-bold">
              <div className={cn(
                "flex items-center gap-3 px-5 py-2.5 rounded-xl font-mono text-2xl transition-all duration-300 border-2",
                isTimeFrozen ? "text-cyan-400 border-cyan-500 bg-cyan-900/40 shadow-[0_0_50px_rgba(34,211,238,0.8)] scale-[1.6] z-[10000] rotate-0" :
                madeInHeavenTimeLeft > 0 ? "text-yellow-400 border-yellow-500 bg-yellow-900/40 shadow-[0_0_30px_rgba(250,204,21,0.6)]" :
                timeLeft <= 300 ? "bg-red-900/30 border-red-500 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.4)] animate-pulse" : "bg-gray-800 border-gray-600 text-gray-100 shadow-lg"
              )}>
                <Timer size={28} className={timeLeft <= 300 && !isTimeFrozen ? "animate-bounce" : isTimeFrozen ? "animate-none" : ""} />
                <span className={isTimeFrozen ? "animate-none" : ""}>{formatTime(timeLeft)}</span>
                {madeInHeavenTimeLeft > 0 && (
                  <span className="text-sm font-black text-yellow-300 bg-yellow-600/50 px-2 py-0.5 rounded-md ml-1 animate-pulse">
                    x2
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-blue-400 text-lg bg-blue-900/20 px-4 py-2 rounded-xl border border-blue-500/30 shadow-lg"><Zap size={20}/> x{combo}</div>
            </div>
          </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">{activeLesson.title}</h1>
            <div className="text-emerald-500 text-sm font-mono mb-8">{activeLesson.category}</div>

            {activeTab === 'theory' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {activeLesson.content.story && (
                  <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <h3 className="text-lg font-bold text-indigo-400 mb-2 flex items-center gap-2">
                      <BookOpen size={20} /> Câu chuyện thuật toán
                    </h3>
                    <p className="text-indigo-200 leading-relaxed italic">
                      "{activeLesson.content.story}"
                    </p>
                  </div>
                )}

                <Section title="Cách làm" content={activeLesson.content.concept} />
                <Section title="Ý tưởng" content={activeLesson.content.idea} />
                <Section title="Ví dụ minh họa" content={activeLesson.content.example} isCode />
                
                {activeLesson.category === 'SORT' && <SortVisualizer />}
                {activeLesson.category === 'GRAPH' && <GraphVisualizer />}
                {activeLesson.category === 'PREFIX SUM' && <PrefixSumVisualizer />}
                {activeLesson.category === 'FREQUENCY' && <FrequencyVisualizer />}
                {activeLesson.category === 'SEARCH' && <SearchVisualizer />}

                {activeLesson.content.examplePractice && (
                  <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-2xl p-6 mt-8">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <Terminal size={24} className="text-emerald-500" /> Thử thách ví dụ
                    </h3>
                    <p className="text-gray-300 mb-6">{activeLesson.content.examplePractice.description}</p>
                    <button
                      onClick={() => {
                        if (activeLesson.content.examplePractice) {
                          setActivePracticeId(activeLesson.content.examplePractice.id);
                          setActiveTab('practice');
                        }
                      }}
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center gap-2"
                    >
                      <Play size={18} /> Làm bài ví dụ ngay
                    </button>
                  </div>
                )}

                {activeLesson.content.examples && activeLesson.content.examples.length > 0 ? (
                  <div className="space-y-8">
                    {activeLesson.content.examples.map((ex, idx) => (
                      <div key={idx} className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 hover:border-emerald-500/30 transition-all">
                        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                          <Code2 size={22} className="text-emerald-500" /> {ex.title}
                        </h3>
                        <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                          {ex.description}
                        </p>
                        <div className="rounded-xl overflow-hidden border border-gray-800 mb-4">
                          <Editor
                            height="250px"
                            defaultLanguage="cpp"
                            theme="vs-dark"
                            value={ex.code}
                            options={{ 
                              readOnly: false, 
                              minimap: { enabled: false }, 
                              fontSize: 14,
                              scrollBeyondLastLine: false,
                              automaticLayout: true
                            }}
                          />
                        </div>
                        <div className="flex flex-col gap-4">
                          <button
                            onClick={() => {
                              const outputId = `output-${activeLesson.id}-${idx}`;
                              const el = document.getElementById(outputId);
                              if (el) el.classList.remove('hidden');
                              confetti({
                                particleCount: 30,
                                spread: 40,
                                origin: { y: 0.8 }
                              });
                            }}
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 active:scale-95"
                          >
                            <Play size={18} /> Chạy thử ví dụ {idx + 1}
                          </button>
                          
                          <div id={`output-${activeLesson.id}-${idx}`} className="hidden">
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-black rounded-xl p-4 border border-emerald-500/30">
                              <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2 text-xs uppercase tracking-wider">
                                <Terminal size={14} /> Console Output
                              </h4>
                              <pre className="text-emerald-100 font-mono text-sm whitespace-pre-wrap">
                                {ex.output || "Program finished with exit code 0"}
                              </pre>
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                      <Code2 size={20} className="text-emerald-500" /> Code C++ mẫu
                    </h3>
                    <div className="rounded-xl overflow-hidden border border-gray-800">
                      <Editor
                        height="300px"
                        defaultLanguage="cpp"
                        theme="vs-dark"
                        value={activeLesson.content.code}
                        options={{ readOnly: true, minimap: { enabled: false }, fontSize: 14 }}
                      />
                    </div>
                    {activeLesson.content.output && (
                      <div className="mt-4">
                        {!showRunOutput ? (
                          <button
                            onClick={() => {
                              setShowRunOutput(true);
                              confetti({
                                particleCount: 30,
                                spread: 40,
                                origin: { y: 0.8 }
                              });
                            }}
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20"
                          >
                            <Play size={18} /> Chạy thử Code
                          </button>
                        ) : (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-gray-900 rounded-xl p-4 border border-gray-800">
                            <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                              <Terminal size={16} /> Kết quả (Output)
                            </h4>
                            <pre className="text-gray-300 font-mono text-sm whitespace-pre-wrap">{activeLesson.content.output}</pre>
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {!showExplanation ? (
                  <button 
                    onClick={() => setShowExplanation(true)}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-900/20"
                  >
                    <Lightbulb size={18} /> Giải thích code
                  </button>
                ) : (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                    <Section title="Giải thích code" content={activeLesson.content.explanation} />
                    
                    {activeLesson.content.simpleExplanation && (
                      <div className="mt-4">
                        {!showSimpleExplanation ? (
                          <button 
                            onClick={() => setShowSimpleExplanation(true)}
                            className="text-sm flex items-center gap-2 text-gray-400 hover:text-emerald-400 transition-colors border border-gray-700 hover:border-emerald-500/50 rounded-lg px-4 py-2"
                          >
                            <HelpCircle size={16} /> Tôi chưa hiểu lắm...
                          </button>
                        ) : (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }} 
                            animate={{ opacity: 1, height: 'auto' }} 
                            className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-5"
                          >
                            <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                              <Lightbulb size={18} /> Giải thích đơn giản
                            </h4>
                            <p className="text-emerald-100/80 leading-relaxed">
                              {activeLesson.content.simpleExplanation}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    )}

                    <Section title="Khi nào sử dụng?" content={activeLesson.content.whenToUse} />
                    <Section title="Lỗi thường gặp" content={activeLesson.content.commonMistakes} className="text-red-400" />
                    
                    {activeLesson.content.quickTips && (
                      <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-5 mb-8">
                        <h4 className="text-yellow-500 font-bold mb-2 flex items-center gap-2">
                          <Zap size={18} /> Mẹo nhớ nhanh (Memory Trick)
                        </h4>
                        <p className="text-yellow-200/80 leading-relaxed">
                          {activeLesson.content.quickTips}
                        </p>
                      </div>
                    )}

                    <button 
                      onClick={() => {
                        if (activeLesson.content.examplePractice) {
                          setActivePracticeId(activeLesson.content.examplePractice.id);
                        }
                        setActiveTab('practice');
                      }}
                      className="w-full mt-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/50 text-lg"
                    >
                      <Terminal size={24} /> Làm bài ví dụ ngay!
                    </button>
                  </motion.div>
                )}

                <div className="pt-8 flex justify-center">
                  <button
                    onClick={handleUnderstand}
                    disabled={completedLessons.includes(activeLesson.id)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-bold text-lg flex items-center gap-2 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {completedLessons.includes(activeLesson.id) ? (
                      <><CheckCircle2 /> Đã hoàn thành</>
                    ) : (
                      <><Zap /> Tôi đã hiểu (+10 EXP)</>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'quiz' && (
              <QuizSection lesson={activeLesson} />
            )}

            {activeTab === 'practice' && (
              <PracticeSection 
                lesson={activeLesson} 
                activePracticeId={activePracticeId} 
                setActivePracticeId={setActivePracticeId} 
                onBackToRoadmap={() => setView('roadmap')}
                bossHealth={bossHealth}
                setBossHealth={setBossHealth}
              />
            )}
            {activeTab === 'skillTree' && (
              <SkillTree onClose={() => setActiveTab('theory')} />
            )}
          </div>

          {/* Skill Bar - Persistent across views once unlocked */}
          <AnimatePresence>
            {view !== 'loading' && view !== 'onboarding' && (
              <motion.div 
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10"
              >
                {ALL_SKILLS.map((skill, index) => {
                  if (!hasSkill(skill.id)) return null;
                  
                  // Only show active skills in the bar
                  const activeSkillIndices = [0, 1, 2, 3, 5, 6, 9, 10]; // Indices of active skills in ALL_SKILLS
                  if (!activeSkillIndices.includes(index)) return null;

                  // Map skill index to its state and cooldown
                  const skillStateMap: Record<number, { cooldown: number, max: number, active: boolean, key: string }> = {
                    0: { cooldown: timeStopCooldown, max: 120, active: isTimeStopSequenceActive || isTimeFrozen, key: 'E' },
                    1: { cooldown: bitesTheDustCooldown, max: 120, active: isBitesTheDustActive, key: 'R' },
                    2: { cooldown: kingCrimsonCooldown, max: 180, active: isKingCrimsonSequenceActive || isKingCrimsonActive, key: 'T' },
                    3: { cooldown: gerCooldown, max: 300, active: isGERActive, key: 'Y' },
                    5: { cooldown: hermitPurpleCooldown, max: 60, active: isHermitPurpleActive, key: 'I' },
                    6: { cooldown: heavensDoorCooldown, max: 90, active: isHeavensDoorActive, key: 'O' },
                    9: { cooldown: theHandCooldown, max: 120, active: isTheHandActive, key: 'U' },
                    10: { cooldown: madeInHeavenCooldown, max: 600, active: isMadeInHeavenActive || madeInHeavenTimeLeft > 0, key: 'P' }
                  };

                  const { cooldown, max, active: isActive, key: hotkey } = skillStateMap[index];
                  const isCooldown = cooldown > 0 && userName !== 'TMkingreal';

                  return (
                    <motion.div 
                      key={skill.id} 
                      whileHover={{ scale: 1.1, y: 5 }}
                      whileTap={{ scale: 0.9 }}
                      animate={{ 
                        scale: isActive ? 1.3 : 1,
                        backgroundColor: isActive ? "rgba(16, 185, 129, 0.3)" : isCooldown ? "rgba(31, 41, 55, 0.8)" : "rgba(17, 24, 39, 0.9)",
                        borderColor: isActive ? "rgba(52, 211, 153, 1)" : isCooldown ? "rgba(55, 65, 81, 1)" : "rgba(55, 65, 81, 1)"
                      }}
                      className={cn(
                        "relative w-14 h-14 rounded-xl border-2 flex flex-col items-center justify-center cursor-pointer overflow-hidden shadow-xl transition-all duration-300",
                        isCooldown ? "text-gray-500" : 
                        isActive ? "text-emerald-300 shadow-[0_0_25px_rgba(52,211,153,0.6)]" :
                        "text-gray-300 hover:border-cyan-500 hover:text-cyan-400"
                      )}
                      onClick={() => {
                        if ((cooldown === 0 || userName === 'TMkingreal') && !isActive) {
                          triggerSkill(index);
                        }
                      }}
                      title={`${skill.name} (${hotkey})`}
                    >
                      {isCooldown && (
                        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none">
                          <rect
                            x="2" y="2" width="52" height="52" rx="10"
                            fill="transparent"
                            stroke="rgba(0,0,0,0.6)"
                            strokeWidth="52"
                            strokeDasharray={208}
                            strokeDashoffset={208 * (1 - cooldown / max)}
                            className="transition-all duration-1000 linear"
                          />
                        </svg>
                      )}
                      <span className="text-lg font-black relative z-10 leading-none">{hotkey}</span>
                      <span className="text-[8px] font-bold uppercase opacity-60 relative z-10 truncate w-full px-1 text-center">
                        {skill.name.split(' ')[0]}
                      </span>
                      {isCooldown && (
                        <span className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white z-20 bg-black/40">
                          {cooldown}s
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>

      {/* LEVEL UP MODAL */}
      <AnimatePresence>
        {showLevelUp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="bg-[#161b22] border border-emerald-500/30 p-8 rounded-2xl shadow-2xl shadow-emerald-500/20 max-w-sm w-full text-center"
            >
              <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trophy size={48} className="text-emerald-400" />
              </div>
              <h2 className="text-3xl font-black text-white mb-2">LEVEL UP!</h2>
              <p className="text-gray-400 mb-6">Bạn đã đạt Cấp độ {level}</p>
              
              {newPerk && (
                <div className="bg-gray-800 rounded-xl p-4 mb-8 border border-gray-700">
                  <div className="text-xs font-bold text-yellow-500 uppercase mb-2">Perk mới nhận được</div>
                  <div className="text-lg font-bold text-white flex items-center justify-center gap-2">
                    <Zap className="text-yellow-500" /> {newPerk}
                  </div>
                </div>
              )}

              <button
                onClick={closeLevelUpModal}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Tiếp tục chiến đấu
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showDailyReward && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl border-4 border-white/20 shadow-[0_0_50px_rgba(99,102,241,0.5)] text-center max-w-sm w-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <Gift size={48} className="text-white animate-bounce" />
                </div>
                <h2 className="text-3xl font-black text-white mb-2">Quà hàng ngày!</h2>
                <p className="text-indigo-100 mb-8">Chào mừng bạn đã trở lại! Đây là món quà nhỏ dành cho bạn hôm nay.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <div className="text-2xl font-black text-white">+50</div>
                    <div className="text-[10px] font-bold text-indigo-200 uppercase">EXP</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                    <div className="text-2xl font-black text-white">+1</div>
                    <div className="text-[10px] font-bold text-indigo-200 uppercase">Lượt quay</div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    claimDailyReward();
                    setShowDailyReward(false);
                    audioManager.playSfx('correct');
                    confetti({
                      particleCount: 150,
                      spread: 100,
                      origin: { y: 0.6 }
                    });
                  }}
                  className="w-full py-4 bg-white text-indigo-600 font-black rounded-2xl shadow-xl hover:bg-indigo-50 transition-colors transform active:scale-95"
                >
                  NHẬN QUÀ NGAY
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  </div>
);
}

function Section({ title, content, isCode, className }: { title: string, content: string, isCode?: boolean, className?: string }) {
  if (!content) return null;
  return (
    <div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      {isCode ? (
        <pre className="bg-gray-800 p-4 rounded-xl text-sm font-mono text-gray-300 overflow-x-auto border border-gray-700">
          {content}
        </pre>
      ) : (
        <div className={cn("text-gray-400 leading-relaxed whitespace-pre-wrap", className)}>
          {content}
        </div>
      )}
    </div>
  );
}

function QuizSection({ lesson }: { lesson: Lesson }) {
  const { 
    addExp, markQuizCompleted, completedQuizzes, equippedPerks, combo,
    isBitesTheDustActive, setIsBitesTheDustActive,
    isKingCrimsonActive, setIsKingCrimsonActive,
    isGERActive, setIsGERActive,
    isHermitPurpleActive, setIsHermitPurpleActive,
    isHeavensDoorActive, setIsHeavensDoorActive,
    isTheHandActive, setIsTheHandActive,
    madeInHeavenTimeLeft
  } = useGameStore();

  const [sessionQuizzes, setSessionQuizzes] = useState<Quiz[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [disabledOptions, setDisabledOptions] = useState<Record<string, number[]>>({});
  const [showSummary, setShowSummary] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  // Initialize session quizzes
  const initSession = useCallback(() => {
    if (!lesson.quizzes || lesson.quizzes.length === 0) return;

    // Shuffle and pick 10 (or all if less than 10)
    const shuffled = [...lesson.quizzes].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);

    // Sort by difficulty: Easy -> Medium -> Hard
    const difficultyOrder: Record<string, number> = { 'Easy': 0, 'Medium': 1, 'Hard': 2 };
    selected.sort((a, b) => (difficultyOrder[a.difficulty] || 0) - (difficultyOrder[b.difficulty] || 0));

    setSessionQuizzes(selected);
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted({});
    setDisabledOptions({});
    setShowSummary(false);
    setScore(0);
    setFeedback(null);
  }, [lesson.quizzes]);

  useEffect(() => {
    initSession();
  }, [initSession]);

  // The Hand effect: Remove two wrong options
  useEffect(() => {
    if (isTheHandActive && sessionQuizzes.length > 0) {
      const currentQuiz = sessionQuizzes[currentIdx];
      if (currentQuiz && currentQuiz.options && !disabledOptions[currentQuiz.id]) {
        const wrongIndices = currentQuiz.options
          .map((_, i) => i)
          .filter(i => i !== currentQuiz.answerIndex);
        
        const toDisable = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);
        setDisabledOptions(prev => ({ ...prev, [currentQuiz.id]: toDisable }));
        audioManager.playSfx('click');
      }
    }
  }, [isTheHandActive, sessionQuizzes, currentIdx]);

  // King Crimson effect: Skip current question
  useEffect(() => {
    if (isKingCrimsonActive && sessionQuizzes.length > 0) {
      const currentQuiz = sessionQuizzes[currentIdx];
      if (currentQuiz) {
        setScore(prev => prev + 1);
        setSubmitted(prev => ({ ...prev, [currentQuiz.id]: true }));
        setFeedback('correct');
        addExp(10);
        setIsKingCrimsonActive(false);
        audioManager.playSfx('correct');
        
        setTimeout(() => {
          if (currentIdx < sessionQuizzes.length - 1) {
            setCurrentIdx(prev => prev + 1);
            setFeedback(null);
          } else {
            setShowSummary(true);
          }
        }, 1500);
      }
    }
  }, [isKingCrimsonActive, sessionQuizzes, currentIdx]);

  if (!lesson.quizzes || lesson.quizzes.length === 0) {
    return <div className="text-center text-gray-500 py-12">Chưa có quiz cho bài học này.</div>;
  }

  if (showSummary) {
    const isPerfect = score === sessionQuizzes.length;
    return (
      <div className="text-center py-12">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }}
          className={`w-24 h-24 ${isPerfect ? 'bg-emerald-500/20 border-emerald-500' : 'bg-blue-500/20 border-blue-500'} rounded-full flex items-center justify-center mx-auto mb-6 border-2`}
        >
          {isPerfect ? <Trophy size={48} className="text-emerald-400" /> : <CheckCircle2 size={48} className="text-blue-400" />}
        </motion.div>
        <h2 className="text-3xl font-bold text-white mb-2">Kết quả: {score}/{sessionQuizzes.length}</h2>
        <p className="text-gray-400 mb-8">
          {isPerfect ? "Tuyệt vời! Bạn đã nắm vững kiến thức này." : "Khá lắm! Hãy luyện tập thêm để đạt điểm tuyệt đối nhé."}
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={initSession}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
          >
            <RotateCcw size={18} /> Làm lại (Random mới)
          </button>
          <button
            onClick={() => {
              const app = document.querySelector('button[data-tab="practice"]') as HTMLButtonElement;
              if (app) app.click();
            }}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all hover:scale-105 active:scale-95"
          >
            <Terminal size={18} /> Tiếp tục thực hành
          </button>
        </div>
      </div>
    );
  }

  const quiz = sessionQuizzes[currentIdx];
  if (!quiz) return null;

  const handleAnswer = (quizId: string, optionIndex: number) => {
    if (submitted[quizId]) return;
    setAnswers(prev => ({ ...prev, [quizId]: optionIndex }));
  };

  const handleSubmit = (quizId: string, correctIndex: number) => {
    if (submitted[quizId]) return;
    let isCorrect = answers[quizId] === correctIndex;
    
    // GER effect: Nullify wrong answer
    if (!isCorrect && isGERActive) {
      isCorrect = true;
      setAnswers(prev => ({ ...prev, [quizId]: correctIndex }));
      setIsGERActive(false);
      audioManager.playSfx('correct');
    }

    setSubmitted(prev => ({ ...prev, [quizId]: true }));
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    
    // Deactivate informational skills after submission
    if (isHermitPurpleActive) setIsHermitPurpleActive(false);
    if (isHeavensDoorActive) setIsHeavensDoorActive(false);
    if (isTheHandActive) setIsTheHandActive(false);

    if (isCorrect) {
      setScore(prev => prev + 1);
      audioManager.playSfx('correct');
      let expGain = 2; // Increased base exp
      if (equippedPerks.includes("p1")) expGain *= 2; 
      addExp(expGain);
      
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.7 }
      });
      
      // Auto-advance on correct after a short delay
      setTimeout(() => {
        markQuizCompleted(quizId, true);
        if (currentIdx < sessionQuizzes.length - 1) {
          setCurrentIdx(prev => prev + 1);
          setFeedback(null);
        } else {
          setShowSummary(true);
        }
      }, 1500);
    } else {
      // Bites the Dust effect: Rewind time on mistake
      if (isBitesTheDustActive) {
        audioManager.playSfx('click');
        setIsBitesTheDustActive(false);
        setTimeout(() => {
          setSubmitted(prev => ({ ...prev, [quizId]: false }));
          setAnswers(prev => ({ ...prev, [quizId]: -1 })); 
          setFeedback(null);
        }, 1000);
        return;
      }

      audioManager.playSfx('error');
      if (equippedPerks.includes("p4")) addExp(5);
      
      // On incorrect, we wait for user to click "Next" to see the explanation
    }
  };

  const nextQuestion = () => {
    const quizId = sessionQuizzes[currentIdx].id;
    markQuizCompleted(quizId, feedback === 'correct');
    if (currentIdx < sessionQuizzes.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setFeedback(null);
    } else {
      setShowSummary(true);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <button
          onClick={() => {
            const app = document.querySelector('button[data-tab="theory"]') as HTMLButtonElement;
            if (app) app.click();
          }}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-bold"
        >
          <ArrowLeft size={16} /> Quay lại Lý thuyết
        </button>
        <div className="flex items-center gap-4">
          <div className="text-xs font-bold px-3 py-1 bg-gray-800 rounded-full border border-gray-700 text-gray-400">
            Độ khó: <span className={
              quiz.difficulty === 'Easy' ? 'text-emerald-400' : 
              quiz.difficulty === 'Medium' ? 'text-yellow-400' : 'text-rose-400'
            }>{quiz.difficulty}</span>
          </div>
          <div className="text-xs font-bold px-3 py-1 bg-gray-800 rounded-full border border-gray-700 text-gray-400">
            Điểm: <span className="text-white">{score}</span>
          </div>
        </div>
      </div>

      <div className="text-sm text-gray-400 mb-4 font-bold">
        Câu hỏi {currentIdx + 1} / {sessionQuizzes.length}
        <div className="h-2 bg-gray-800 rounded-full mt-2 overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${((currentIdx + 1) / sessionQuizzes.length) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={quiz.id}
          initial={{ opacity: 0, x: 20 }}
          animate={feedback === 'incorrect' ? {
            opacity: 1,
            x: [0, -10, 10, -10, 10, 0],
            transition: { duration: 0.4 }
          } : {
            opacity: 1,
            x: 0
          }}
          exit={{ opacity: 0, x: -20 }}
          className={`bg-gray-800/50 border rounded-2xl p-8 transition-colors duration-300 ${
            feedback === 'correct' ? 'border-emerald-500/50 bg-emerald-500/5' : 
            feedback === 'incorrect' ? 'border-rose-500/50 bg-rose-500/5' : 'border-gray-700'
          }`}
        >
          <div className="relative">
            {feedback === 'incorrect' && (
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-4 -right-4 bg-rose-500 text-white p-2 rounded-full shadow-lg z-10"
              >
                <X size={24} />
              </motion.div>
            )}
            {feedback === 'correct' && (
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-4 -right-4 bg-emerald-500 text-white p-2 rounded-full shadow-lg z-10"
              >
                <Check size={24} />
              </motion.div>
            )}

            <h3 className="text-xl font-bold text-white mb-6 leading-relaxed">{quiz.question}</h3>
            
            {quiz.codeSnippet && (
              <div className="mb-6 rounded-xl overflow-hidden border border-gray-700 bg-gray-900/80">
                <div className="bg-gray-800 px-4 py-2 border-bottom border-gray-700 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400">C++ Code Snippet</span>
                  <Code size={14} className="text-gray-500" />
                </div>
                <pre className="p-4 text-sm font-mono text-indigo-300 overflow-x-auto">
                  <code>{quiz.codeSnippet}</code>
                </pre>
              </div>
            )}

            <div className="grid gap-3">
              {quiz.options.map((option, i) => {
                const isSelected = answers[quiz.id] === i;
                const isCorrect = i === quiz.answerIndex;
                const isSubmitted = submitted[quiz.id];
                const isDisabled = disabledOptions[quiz.id]?.includes(i);

                let buttonClass = "w-full p-4 rounded-xl text-left font-medium transition-all flex items-center justify-between border-2 ";
                
                if (isDisabled) {
                  buttonClass += "bg-gray-900/50 border-gray-800 text-gray-600 cursor-not-allowed opacity-50";
                } else if (isSubmitted) {
                  if (isCorrect) {
                    buttonClass += "bg-emerald-500/20 border-emerald-500 text-emerald-400";
                  } else if (isSelected) {
                    buttonClass += "bg-rose-500/20 border-rose-500 text-rose-400";
                  } else {
                    buttonClass += "bg-gray-800/50 border-gray-700 text-gray-500";
                  }
                } else {
                  buttonClass += isSelected 
                    ? "bg-indigo-500/20 border-indigo-500 text-indigo-300" 
                    : "bg-gray-800/50 border-gray-700 text-gray-300 hover:border-gray-500 hover:bg-gray-800";
                }

                return (
                  <button
                    key={i}
                    disabled={isSubmitted || isDisabled}
                    onClick={() => handleAnswer(quiz.id, i)}
                    className={buttonClass}
                  >
                    <span>{option}</span>
                    {isSubmitted && isCorrect && <Check size={18} className="text-emerald-400" />}
                    {isSubmitted && isSelected && !isCorrect && <X size={18} className="text-rose-400" />}
                  </button>
                );
              })}
            </div>

            {submitted[quiz.id] && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-4 rounded-xl border ${
                  answers[quiz.id] === quiz.answerIndex 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Info size={18} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="font-bold text-sm mb-1">
                      {answers[quiz.id] === quiz.answerIndex ? 'Chính xác!' : 'Chưa đúng rồi!'}
                    </p>
                    <p className="text-xs opacity-90 leading-relaxed">
                      {quiz.explanation || `Đáp án đúng là: ${quiz.options[quiz.answerIndex]}`}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {submitted[quiz.id] && feedback === 'incorrect' && (
              <button
                onClick={nextQuestion}
                className="mt-8 w-full py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
              >
                Câu tiếp theo <ChevronRight size={18} />
              </button>
            )}

            {!submitted[quiz.id] && (
              <button
                disabled={answers[quiz.id] === undefined}
                onClick={() => handleSubmit(quiz.id, quiz.answerIndex)}
                className={`mt-8 w-full py-4 rounded-xl font-bold transition-all shadow-lg ${
                  answers[quiz.id] === undefined
                    ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                Kiểm tra đáp án
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Skills Hint */}
      <div className="grid grid-cols-2 gap-4">
        {isHermitPurpleActive && (
          <div className="col-span-2 bg-purple-900/30 border border-purple-500/50 p-4 rounded-xl text-purple-300 text-sm flex items-center gap-3 animate-pulse">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center shrink-0">
              <Zap size={16} className="text-white" />
            </div>
            <span>Hermit Purple: Đáp án đúng là <strong>{quiz.options[quiz.answerIndex]}</strong></span>
          </div>
        )}
        {isHeavensDoorActive && (
          <div className="col-span-2 bg-yellow-900/30 border border-yellow-500/50 p-4 rounded-xl text-yellow-300 text-sm flex items-center gap-3 animate-pulse">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shrink-0">
              <Zap size={16} className="text-white" />
            </div>
            <span>Heaven's Door: {quiz.explanation || "Hãy tập trung vào logic của bài học!"}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function PracticeSection({ 
  lesson, 
  activePracticeId, 
  setActivePracticeId,
  onBackToRoadmap,
  bossHealth,
  setBossHealth
}: { 
  lesson: Lesson;
  activePracticeId: string | null;
  setActivePracticeId: (id: string | null) => void;
  onBackToRoadmap: () => void;
  bossHealth: number;
  setBossHealth: (val: number | ((prev: number) => number)) => void;
}) {
  const { addExp, markPracticeCompleted, markLessonCompleted, completedPractices, equippedPerks } = useGameStore();
  
  // Combine regular practices with example practice if it exists
  const allPractices = [...(lesson.practices || [])];
  if (lesson.content.examplePractice && !allPractices.find(p => p.id === lesson.content.examplePractice?.id)) {
    allPractices.unshift(lesson.content.examplePractice);
  }

  // Set initial practice if none selected or if current selection is invalid for this lesson
  useEffect(() => {
    const isValidId = allPractices.some(p => p.id === activePracticeId);
    if ((!activePracticeId || !isValidId) && allPractices.length > 0) {
      setActivePracticeId(allPractices[0].id);
    }
  }, [activePracticeId, allPractices, setActivePracticeId]);

  const activePractice = allPractices.find(p => p.id === activePracticeId);
  console.log("PracticeSection activePractice:", activePractice);
  const [code, setCode] = useState<string>(activePractice?.template || "");
  const [output, setOutput] = useState<string>("");
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [passedTests, setPassedTests] = useState<number>(0);
  const [showHint, setShowHint] = useState(false);

  const formatCode = () => {
    // Very basic auto-formatter
    let formatted = code
      .replace(/;(?!\s)/g, '; ')
      .replace(/\{(?!\s)/g, ' { ')
      .replace(/\}(?!\s)/g, ' } ')
      .replace(/\s+/g, ' ')
      .replace(/;\s/g, ';\n  ')
      .replace(/\{\s/g, '{\n  ')
      .replace(/\}\s/g, '\n}\n')
      .trim();
    setCode(formatted);
  };

  useEffect(() => {
    if (activePractice) {
      setCode(activePractice.template);
      setStatus('idle');
      setOutput('');
      setPassedTests(0);
      if (activePractice.isBoss) {
        setBossHealth(100);
      }
    }
  }, [activePracticeId, activePractice]);

  if (!lesson.practices || lesson.practices.length === 0) {
    return <div className="text-center text-gray-500 py-12">Chưa có bài thực hành cho bài học này.</div>;
  }

  const handleRun = async () => {
    if (!activePractice) return;
    setStatus('running');
    setOutput('Đang biên dịch...\n');
    
    try {
      // Simple validation first
      const hasMain = code.includes('int main') || code.includes('void main');
      if (!hasMain) {
        setStatus('error');
        setOutput(prev => prev + '\n--------------------------------\n');
        setOutput(prev => prev + 'Lỗi: Code của bạn thiếu hàm main.\n');
        return;
      }

      const hasInputFunctions = code.includes('cin') || code.includes('scanf') || code.includes('getline');
      const testCases = activePractice.testCases || [];
      const requiresInput = testCases.some(tc => tc.input.trim() !== '');

      if (requiresInput && !hasInputFunctions) {
        setStatus('error');
        setOutput(prev => prev + '\n--------------------------------\n');
        setOutput(prev => prev + 'Lỗi: Bài toán yêu cầu nhập dữ liệu (input), nhưng code của bạn không có lệnh cin, scanf hoặc getline.\n');
        return;
      }

      let allPassed = true;
      let passedCount = 0;

      if (testCases.length === 0) {
        // Fallback if no test cases
        setTimeout(() => {
          setStatus('success');
          audioManager.playSfx('correct');
          setOutput(prev => prev + 'Chương trình kết thúc thành công.\nTiến trình hoàn tất! 🎉');
        }, 1000);
        return;
      }

      for (let i = 0; i < testCases.length; i++) {
        const tc = testCases[i];
        setOutput(prev => prev + `Đang chạy Test Case ${i + 1}...\n`);
        
        const response = await fetch('https://wandbox.org/api/compile.json', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            compiler: 'gcc-head',
            code: code,
            stdin: tc.input
          })
        });

        const result = await response.json();

        if (result.status !== '0') {
          allPassed = false;
          setStatus('error');
          setOutput(prev => prev + `\nLỗi biên dịch hoặc Runtime Error ở Test Case ${i + 1}:\n${result.compiler_error || result.program_error}\n`);
          break;
        }

        const normalizeOutput = (str: string) => {
          return str.replace(/\r\n/g, '\n')
                    .split('\n')
                    .map(line => line.trimEnd())
                    .join('\n')
                    .trim();
        };

        const actualOutput = normalizeOutput(result.program_output || '');
        const expectedOutput = normalizeOutput(tc.expectedOutput);

        if (actualOutput !== expectedOutput) {
          allPassed = false;
          setStatus('error');
          setOutput(prev => prev + `\nTest Case ${i + 1} Thất bại!\nInput:\n${tc.input}\n\nOutput của bạn:\n${actualOutput}\n\nOutput dự kiến:\n${expectedOutput}\n`);
          break;
        } else {
          passedCount++;
          setOutput(prev => prev + `Test Case ${i + 1} Thành công!\n`);
        }
      }

      setPassedTests(passedCount);

      if (allPassed) {
        setStatus('success');
        audioManager.playSfx('correct');
        setOutput(prev => prev + '\n--------------------------------\n');
        
        if (activePractice.isBoss) {
          setBossHealth(prev => Math.max(0, prev - 25));
          setOutput(prev => prev + 'Đòn tấn công chí mạng! Boss mất 25% máu!\n');
          if (bossHealth <= 25) {
            setOutput(prev => prev + 'BOSS ĐÃ BỊ TIÊU DIỆT! 🎉\n');
          } else {
            setStatus('idle'); // Allow running again to finish boss
            return;
          }
        }

        setOutput(prev => prev + 'Tất cả Test Cases đều chính xác!\n');
        setOutput(prev => prev + 'Tiến trình hoàn tất! 🎉');
        
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        
        if (!completedPractices.includes(activePractice.id)) {
          let expGain = activePractice.difficulty === 'Easy' ? 10 : activePractice.difficulty === 'Medium' ? 20 : 40;
          if (activePractice.id.startsWith('boss')) {
            expGain = 20;
            if (equippedPerks.includes("p9")) expGain += 50;
          }
          if (equippedPerks.includes("p2")) expGain *= 2;
          addExp(expGain);
          markPracticeCompleted(activePractice.id);

          // Progression logic: 4th or last practice unlocks next lesson
          const currentIndex = allPractices.findIndex(p => p.id === activePractice.id);
          if (currentIndex === 3 || currentIndex === allPractices.length - 1) {
            markLessonCompleted(lesson.id);
            setOutput(prev => prev + '\n\n🎉 CHÚC MỪNG! BẠN ĐÃ MỞ KHÓA BÀI HỌC TIẾP THEO!');
            
            // Exit practice view after a delay to show unlock animation
            setTimeout(() => {
              onBackToRoadmap();
            }, 3000);
          }
        }

        // Auto-advance to next practice after 2 seconds
        const currentIndex = allPractices.findIndex(p => p.id === activePractice.id);
        if (currentIndex < allPractices.length - 1 && currentIndex !== 3) {
          setTimeout(() => {
            setActivePracticeId(allPractices[currentIndex + 1].id);
          }, 2000);
        }
      }
    } catch (error) {
      console.error("Compilation error:", error);
      setStatus('error');
      setOutput(prev => prev + '\nLỗi kết nối đến máy chủ biên dịch. Vui lòng thử lại sau.\n');
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col h-full border border-gray-800 rounded-xl overflow-hidden">
      {activePractice?.isBoss && (
        <div className="bg-red-950/40 p-4 border-b border-red-900/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-red-400 font-black text-sm uppercase tracking-widest flex items-center gap-2">
              <Zap size={16} className="fill-red-400" /> BOSS FIGHT: {activePractice.title}
            </span>
            <span className="text-red-400 font-mono font-bold">{bossHealth}%</span>
          </div>
          <div className="h-4 bg-gray-900 rounded-full overflow-hidden border border-red-900/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: `${bossHealth}%` }}
              className="h-full bg-gradient-to-r from-red-600 to-orange-500"
            />
          </div>
        </div>
      )}
      <div className="bg-gray-900 px-4 py-2 border-b border-gray-800 flex justify-between items-center">
        <button
          onClick={onBackToRoadmap}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-xs font-bold"
        >
          <ArrowLeft size={14} /> Quay lại Lộ trình
        </button>
        <div className="flex gap-2">
          <button
            onClick={formatCode}
            className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
          >
            <Code2 size={14} /> Format
          </button>
          <button
            onClick={() => setShowHint(true)}
            className="px-3 py-1 bg-indigo-900/50 hover:bg-indigo-800 text-indigo-300 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
          >
            <Eye size={14} /> Gợi ý
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-indigo-900/20 border-b border-indigo-500/30 p-4 flex justify-between items-start"
          >
            <div className="flex gap-3">
              <div className="mt-1 text-indigo-400"><Zap size={16} /></div>
              <div>
                <h4 className="text-sm font-bold text-indigo-300">Gợi ý từ Hệ thống</h4>
                <p className="text-xs text-indigo-200/70 mt-1">
                  {activePractice?.hint || (activePractice?.difficulty === 'Easy' 
                    ? "Hãy thử sử dụng cout << để in kết quả ra màn hình. Đừng quên dấu chấm phẩy ở cuối câu lệnh nhé!" 
                    : activePractice?.difficulty === 'Medium'
                    ? "Bạn có thể cần sử dụng vòng lặp for hoặc while để xử lý mảng. Hãy chú ý điều kiện dừng của vòng lặp."
                    : "Đây là bài toán khó. Hãy thử chia nhỏ vấn đề và sử dụng các cấu trúc dữ liệu như Map hoặc Set nếu cần.")}
                </p>
              </div>
            </div>
            <button onClick={() => setShowHint(false)} className="text-indigo-400 hover:text-white">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Practice Tabs */}
      <div className="flex bg-gray-900 border-b border-gray-800 overflow-x-auto">
        {allPractices.map(p => (
          <button
            key={p.id}
            onClick={() => {
              setActivePracticeId(p.id);
              setCode(p.template);
              setStatus('idle');
              setOutput('');
              setPassedTests(0);
            }}
            className={cn(
              "px-4 py-3 text-sm font-medium whitespace-nowrap border-r border-gray-800 flex items-center gap-2",
              activePracticeId === p.id ? "bg-[#161b22] text-emerald-400" : "text-gray-500 hover:text-gray-300 hover:bg-gray-800"
            )}
          >
            {p.id.includes('ex') ? "Ví dụ" : p.title} 
            {completedPractices.includes(p.id) && <CheckCircle2 size={14} className="text-emerald-500" />}
            <span className={cn(
              "ml-2 text-xs px-1.5 py-0.5 rounded",
              p.difficulty === 'Easy' ? "bg-green-500/20 text-green-400" : 
              p.difficulty === 'Medium' ? "bg-yellow-500/20 text-yellow-400" : 
              "bg-red-500/20 text-red-400"
            )}>
              {p.difficulty}
            </span>
          </button>
        ))}
      </div>

      {activePractice && (
        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
          {/* Problem Description */}
          <div className="w-full lg:w-1/3 bg-[#161b22] border-r border-gray-800 p-6 overflow-y-auto">
            <h2 className="text-xl font-bold text-white mb-4">{activePractice.title}</h2>
            <div className="prose prose-invert prose-sm">
              <p className="text-gray-300">{activePractice.description}</p>
            </div>
            
            {/* Input/Output Examples */}
            <div className="mt-8 space-y-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Ví dụ</h3>
              {activePractice.testCases.map((tc, idx) => (
                <div key={idx} className="space-y-3 bg-black/30 p-4 rounded-lg border border-gray-800">
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Input</div>
                    <pre className="text-xs text-emerald-400 font-mono bg-black/50 p-2 rounded">{tc.input}</pre>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase mb-1">Output dự kiến</div>
                    <pre className="text-xs text-blue-400 font-mono bg-black/50 p-2 rounded">{tc.expectedOutput}</pre>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Editor & Terminal */}
          <div className="flex-1 flex flex-col bg-[#0d1117]">
            <div className="flex-1 relative">
              <Editor
                height="100%"
                defaultLanguage="cpp"
                theme="vs-dark"
                value={code}
                onChange={(val) => setCode(val || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  padding: { top: 16 }
                }}
              />
            </div>
            
            {/* Terminal / Output */}
            <div className="h-64 border-t border-gray-800 bg-[#161b22] flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-gray-900">
                <span className="text-sm font-bold text-gray-400">Terminal</span>
                <button
                  onClick={handleRun}
                  disabled={status === 'running'}
                  className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-4 py-1.5 rounded text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <Play size={14} /> RUN CODE
                </button>
              </div>
              <div className="flex-1 p-4 overflow-y-auto font-mono text-sm relative">
                {status === 'idle' && <span className="text-gray-500">Nhấn RUN CODE để chạy thử...</span>}
                {status === 'running' && <span className="text-yellow-400 animate-pulse">{output}</span>}
                {status === 'success' && <span className="text-emerald-400 whitespace-pre-wrap">{output}</span>}
                {status === 'error' && (
                  <div className="flex flex-col gap-4">
                    <span className="text-red-400 whitespace-pre-wrap">{output}</span>
                    {activePractice.solution && (
                      <button
                        onClick={() => {
                          setCode(activePractice.solution || "");
                          setStatus('idle');
                          setOutput('Đã tải lời giải mẫu. Bạn có thể nhấn RUN CODE để kiểm tra.');
                        }}
                        className="w-fit bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-xs font-bold transition-colors flex items-center gap-2"
                      >
                        <Eye size={14} /> XEM LỜI GIẢI MẪU
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
