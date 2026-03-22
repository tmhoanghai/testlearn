import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Map, Gift, Trophy, Flame, Zap, User, Sparkles, Calendar, CheckCircle2, Volume2, VolumeX, Settings } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { ALL_LESSONS } from '../data/lessons';
import Roulette from './Roulette';
import { audioManager } from '../utils/audio';
import clsx from 'clsx';

interface MainMenuProps {
  onStart: () => void;
  onRoadmap: () => void;
  onPerks: () => void;
  onSkillTree: () => void;
}

export default function MainMenu({ onStart, onRoadmap, onPerks, onSkillTree }: MainMenuProps) {
  const { 
    userName, level, exp, maxExp, rank, streak, combo, completedLessons, spins, isLessonFullyCompleted,
    dailyQuests, claimQuestReward, isMuted, toggleMute
  } = useGameStore();
  const [showRoulette, setShowRoulette] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Find current lesson
  const currentLessonIndex = ALL_LESSONS.findIndex(l => !isLessonFullyCompleted(l.id));
  const currentLesson = currentLessonIndex !== -1 ? ALL_LESSONS[currentLessonIndex] : ALL_LESSONS[ALL_LESSONS.length - 1];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 overflow-y-auto w-full max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full"
      >
        <div className="text-center mb-12 relative">
          <div className="absolute top-0 right-0 flex gap-2">
            <button 
              onClick={() => {
                toggleMute();
                audioManager.playSfx('click');
              }}
              className="p-3 bg-gray-900 border border-gray-800 rounded-xl text-gray-400 hover:text-white transition-colors"
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Chào mừng trở lại, <span className="text-emerald-400">{userName}</span>!
          </h1>
          <p className="text-xl text-gray-400">Sẵn sàng để tiếp tục hành trình TheMaster Coding?</p>
        </div>

        {/* Bento Grid Stats & Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 mb-12 h-auto md:h-[500px]">
          {/* Main Action: Continue Learning */}
          <button
            onClick={onStart}
            className="md:col-span-2 md:row-span-2 group relative bg-gradient-to-br from-emerald-600 to-emerald-900 border border-emerald-500/50 rounded-3xl p-8 text-left overflow-hidden transition-all hover:scale-[1.02] active:scale-95 shadow-2xl shadow-emerald-900/20 flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -mr-32 -mt-32 transition-transform group-hover:scale-150"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-emerald-500/30 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm border border-emerald-400/30">
                <Play size={32} className="text-emerald-100" />
              </div>
              <h2 className="text-3xl font-black text-white mb-2">Tiếp tục hành trình</h2>
              <p className="text-emerald-200/80 mb-6 text-lg">Bài học hiện tại: <span className="text-white font-bold">{currentLesson.title}</span></p>
            </div>
            <div className="relative z-10 inline-flex items-center gap-3 text-lg font-black text-emerald-300 bg-emerald-950/50 px-6 py-3 rounded-full border border-emerald-500/30 w-fit">
              Học ngay <Play size={18} />
            </div>
          </button>

          {/* Stats: Level & Rank */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/50 transition-colors">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                <Trophy size={20} className="text-emerald-400" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Trình độ</span>
            </div>
            <div>
              <div className="text-4xl font-black text-white">Lv.{level}</div>
              <div className="text-sm font-bold text-emerald-500 uppercase tracking-wider">{rank}</div>
            </div>
          </div>

          {/* Stats: Streak */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-orange-500/50 transition-colors">
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                <Flame size={20} className="text-orange-400" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Chuỗi</span>
            </div>
            <div>
              <div className="text-4xl font-black text-white">{streak}</div>
              <div className="text-sm font-bold text-orange-500 uppercase tracking-wider">Ngày Streak</div>
            </div>
          </div>

          {/* Roadmap Action */}
          <button
            onClick={onRoadmap}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-indigo-500/50 transition-all hover:bg-indigo-900/10"
          >
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Map size={20} className="text-indigo-400" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Lộ trình</span>
            </div>
            <div className="text-left">
              <div className="text-xl font-black text-white">Bản đồ học tập</div>
              <div className="text-xs text-gray-500 mt-1">Xem tiến độ của bạn</div>
            </div>
          </button>

          {/* Perks Action */}
          <button
            onClick={onPerks}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-purple-500/50 transition-all hover:bg-purple-900/10"
          >
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Gift size={20} className="text-purple-400" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Cửa hàng</span>
            </div>
            <div className="text-left">
              <div className="text-xl font-black text-white">Kho Perk</div>
              <div className="text-xs text-gray-500 mt-1">{spins} lượt quay mới</div>
            </div>
          </button>

          {/* Skill Tree Action */}
          <button
            onClick={onSkillTree}
            className="bg-gray-900 border border-gray-800 rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/50 transition-all hover:bg-emerald-900/10"
          >
            <div className="flex justify-between items-start">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Zap size={20} className="text-emerald-400" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Kỹ năng</span>
            </div>
            <div className="text-left">
              <div className="text-xl font-black text-white">Skill Tree</div>
              <div className="text-xs text-gray-500 mt-1">Nâng cấp kỹ năng</div>
            </div>
          </button>
        </div>

        {/* Roulette Button */}
        {spins > 0 && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-8 text-center"
          >
            <button
              onClick={() => {
                setShowRoulette(true);
                audioManager.playSfx('click');
              }}
              className="relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-black rounded-full text-xl transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(234,179,8,0.4)] animate-pulse"
            >
              <Sparkles className="text-white" />
              Bạn có {spins} lượt quay Perk!
              <Sparkles className="text-white" />
            </button>
          </motion.div>
        )}

        {/* Daily Quests Section */}
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="text-emerald-400" size={24} />
            <h2 className="text-2xl font-black text-white">Nhiệm vụ hàng ngày</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dailyQuests.map((quest) => (
              <div 
                key={quest.id}
                className={clsx(
                  "bg-gray-900 border rounded-2xl p-5 transition-all",
                  quest.isCompleted && !quest.isClaimed ? "border-emerald-500/50 bg-emerald-500/5" : "border-gray-800"
                )}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-bold text-white">{quest.title}</h3>
                  {quest.isClaimed ? (
                    <CheckCircle2 size={18} className="text-emerald-500" />
                  ) : (
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {quest.current}/{quest.target}
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-400 mb-4">{quest.description}</p>
                
                <div className="w-full bg-gray-800 h-2 rounded-full mb-4 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(quest.current / quest.target) * 100}%` }}
                    className="h-full bg-emerald-500"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded">+{quest.rewardExp} EXP</span>
                    {quest.rewardSpins > 0 && (
                      <span className="text-xs font-bold text-yellow-400 bg-yellow-500/10 px-2 py-1 rounded">+{quest.rewardSpins} Spin</span>
                    )}
                  </div>
                  
                  {quest.isCompleted && !quest.isClaimed && (
                    <button
                      onClick={() => {
                        claimQuestReward(quest.id);
                        audioManager.playSfx('correct');
                      }}
                      className="text-xs font-bold text-black bg-emerald-400 hover:bg-emerald-300 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Nhận thưởng
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {showRoulette && <Roulette onClose={() => setShowRoulette(false)} />}
    </div>
  );
}
