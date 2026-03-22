import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Lock, Play, ArrowLeft } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { ALL_LESSONS } from '../data/lessons';
import { cn } from '../utils';

interface RoadmapProps {
  onBack: () => void;
  onSelectLesson: (id: string) => void;
}

export default function Roadmap({ onBack, onSelectLesson }: RoadmapProps) {
  const { isLessonFullyCompleted, lastUnlockedLessonId, clearLastUnlocked, completedLessons, userName } = useGameStore();

  const progress = Math.round((completedLessons.length / ALL_LESSONS.length) * 100);

  useEffect(() => {
    if (lastUnlockedLessonId) {
      // Clear after some time so animation only plays once
      const timer = setTimeout(() => {
        clearLastUnlocked();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [lastUnlockedLessonId, clearLastUnlocked]);

  return (
    <div className="flex-1 flex flex-col bg-[#0d1117] overflow-hidden">
      <div className="p-6 border-b border-gray-800 flex items-center justify-between bg-[#161b22] sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-black text-white">Lộ trình TheMaster</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs font-bold text-gray-500 uppercase">Tiến độ tổng thể</span>
            <span className="text-sm font-black text-emerald-400">{progress}%</span>
          </div>
          <div className="w-32 h-3 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 relative">
        <div className="max-w-3xl mx-auto relative py-12">
          {/* The Path Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-gray-800 -translate-x-1/2 rounded-full"></div>

          {ALL_LESSONS.map((lesson, index) => {
            const isCompleted = isLessonFullyCompleted(lesson.id);
            const isCurrent = !isCompleted && (userName === 'TMkingreal' || index === 0 || isLessonFullyCompleted(ALL_LESSONS[index - 1].id));
            const isLocked = userName !== 'TMkingreal' && !isCompleted && !isCurrent;
            const isNewlyUnlocked = lastUnlockedLessonId === lesson.id;

            // Determine side (left or right)
            const isLeft = index % 2 === 0;

            return (
              <div key={lesson.id} className={`relative flex items-center justify-center mb-24 ${isLeft ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Connecting Line Glow (if completed or current) */}
                {(isCompleted || isCurrent || isNewlyUnlocked) && index > 0 && (
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: '100%' }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className={cn(
                      "absolute left-1/2 bottom-full w-2 -translate-x-1/2",
                      isCompleted ? "bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.8)]" : "bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.8)]"
                    )}
                    style={{ height: '6rem' }} // matches mb-24 roughly
                  />
                )}

                {/* Content Card */}
                <div className={`w-5/12 ${isLeft ? 'text-right pr-12' : 'text-left pl-12'}`}>
                  <motion.div
                    initial={isNewlyUnlocked ? { scale: 0.8, opacity: 0, y: 20 } : { opacity: 0, x: isLeft ? -50 : 50 }}
                    animate={isNewlyUnlocked ? { 
                      scale: [0.8, 1.1, 1],
                      opacity: 1, 
                      y: 0,
                      boxShadow: [
                        "0 0 0px rgba(99,102,241,0)",
                        "0 0 50px rgba(99,102,241,0.5)",
                        "0 0 20px rgba(99,102,241,0.2)"
                      ]
                    } : {}}
                    whileInView={!isNewlyUnlocked ? { opacity: 1, x: 0 } : {}}
                    transition={isNewlyUnlocked ? { duration: 1, times: [0, 0.5, 1] } : {}}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`p-6 rounded-2xl border ${
                      isCompleted ? 'bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.1)]' :
                      (isCurrent || isNewlyUnlocked) ? 'bg-indigo-900/30 border-indigo-500 shadow-[0_0_30px_rgba(99,102,241,0.2)]' :
                      'bg-gray-900/50 border-gray-800 opacity-50'
                    }`}
                  >
                    <div className={`text-xs font-bold mb-2 uppercase tracking-wider ${
                      isCompleted ? 'text-emerald-400' : isCurrent ? 'text-indigo-400' : 'text-gray-500'
                    }`}>
                      {lesson.category}
                    </div>
                    <h3 className={`text-xl font-black mb-2 ${isLocked ? 'text-gray-500' : 'text-white'}`}>
                      {isLocked ? 'Bài học đang khóa' : lesson.title}
                    </h3>
                    {!isLocked && (
                      <p className="text-sm text-gray-400 mb-4 line-clamp-3">
                        {lesson.content.story || lesson.content.concept}
                      </p>
                    )}
                    {isLocked && (
                      <p className="text-sm text-gray-600 mb-4 italic">
                        Hoàn thành các bài trước để mở khóa nội dung này.
                      </p>
                    )}
                    
                    {!isLocked && (
                      <button
                        onClick={() => onSelectLesson(lesson.id)}
                        className={`px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 transition-transform hover:scale-105 active:scale-95 ${
                          isCompleted ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600/30' :
                          'bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-900/50'
                        } ${isLeft ? 'ml-auto' : ''}`}
                      >
                        {isCompleted ? 'Ôn tập' : 'Học ngay'} <Play size={14} />
                      </button>
                    )}
                  </motion.div>
                </div>

                {/* Center Node */}
                <div className="absolute left-1/2 -translate-x-1/2 z-10 flex items-center justify-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className={`w-16 h-16 rounded-full border-4 flex items-center justify-center bg-[#0d1117] ${
                      isCompleted ? 'border-emerald-500 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.4)]' :
                      (isCurrent || isNewlyUnlocked) ? 'border-indigo-500 text-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.6)] animate-pulse' :
                      'border-gray-700 text-gray-600'
                    }`}
                  >
                    {isCompleted ? <Check size={28} strokeWidth={3} /> : 
                     (isCurrent || isNewlyUnlocked) ? <Play size={28} className="ml-1" fill="currentColor" /> : 
                     <Lock size={24} />}
                  </motion.div>
                </div>

                {/* Empty space for the other side */}
                <div className="w-5/12"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
