import React from 'react';
import { Trophy, Flame, Zap, X, Lock, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '../store/gameStore';

export const Header: React.FC = () => {
  const { 
    level, exp, streak, combo, avatars, selectedAvatar, unlockedAvatars, 
    achievements, selectAvatar, claimAchievementReward, equippedPerks,
    setCustomAvatar, unlockAll
  } = useGameStore();
  
  const [showAchievementModal, setShowAchievementModal] = React.useState(false);
  const [showAvatarModal, setShowAvatarModal] = React.useState(false);
  const [customUrl, setCustomUrl] = React.useState('');
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const pendingAchievements = achievements.filter(a => a.isCompleted && !a.isClaimed).length;

  return (
    <>
      <div className="bg-[#161b22] border-b border-gray-800 px-6 py-3 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAvatarModal(true)}
            className="w-10 h-10 rounded-full border-2 border-emerald-500 overflow-hidden hover:scale-110 transition-transform bg-gray-800"
          >
            <img 
              src={selectedAvatar} 
              alt="Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </button>
          <div className="flex flex-col">
            <span className="text-white font-bold text-sm">Cấp {level}</span>
            <div className="w-32 h-1.5 bg-gray-800 rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${(exp % 100)}%` }} />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2">
            {equippedPerks.map(perkId => (
              <div key={perkId} className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500/30" title={perkId}>
                <Zap size={12} className="text-yellow-500 fill-yellow-500" />
              </div>
            ))}
          </div>
          <button 
            onClick={() => setShowAchievementModal(true)}
            className="flex items-center gap-2 text-gray-400 hover:text-yellow-400 transition-colors relative"
          >
            <Trophy size={20} />
            {pendingAchievements > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                {pendingAchievements}
              </span>
            )}
            <span className="font-bold text-sm hidden sm:inline">Thành tựu</span>
          </button>
          <div className="flex items-center gap-2 text-orange-400">
            <Flame size={20} className="fill-orange-400" />
            <span className="font-bold text-sm">{streak} ngày</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <Zap size={20} className="fill-emerald-400" />
            <span className="font-bold text-sm">{exp} EXP</span>
          </div>
          <button onClick={unlockAll} className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">Unlock</button>
        </div>
      </div>

      <AnimatePresence>
        {showAchievementModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Trophy className="text-yellow-400" /> Thành tựu của bạn
                </h2>
                <button onClick={() => setShowAchievementModal(false)} className="text-gray-400 hover:text-white">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-4">
                {achievements.map(achievement => (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-xl border transition-all ${
                      achievement.isCompleted 
                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                        : 'bg-gray-800/50 border-gray-700'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className={`font-bold ${achievement.isCompleted ? 'text-emerald-400' : 'text-gray-300'}`}>
                          {achievement.title}
                        </h3>
                        <p className="text-sm text-gray-400">{achievement.description}</p>
                      </div>
                      {achievement.isCompleted && !achievement.isClaimed && (
                        <button 
                          onClick={() => claimAchievementReward(achievement.id)}
                          className="px-3 py-1 bg-yellow-600 hover:bg-yellow-500 text-white text-xs font-bold rounded-lg transition-colors"
                        >
                          Nhận thưởng
                        </button>
                      )}
                      {achievement.isClaimed && (
                        <span className="text-xs text-emerald-500 font-bold uppercase">Đã nhận</span>
                      )}
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${achievement.isCompleted ? 'bg-emerald-500' : 'bg-blue-500'}`}
                        style={{ width: `${(achievement.current / achievement.target) * 100}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-[10px] text-gray-500 font-mono">
                        {achievement.current} / {achievement.target}
                      </span>
                      <span className="text-[10px] text-yellow-500 font-bold">
                        +{achievement.rewardExp} EXP
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {showAvatarModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-md overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">Chọn Avatar</h2>
                <button onClick={() => setShowAvatarModal(false)} className="text-gray-400 hover:text-white">
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 border-b border-gray-800 bg-gray-800/30">
                <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Tự đặt Avatar</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Dán link ảnh (URL)..." 
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                    <button 
                      onClick={() => {
                        if (customUrl.trim()) {
                          setCustomAvatar(customUrl.trim());
                          setShowAvatarModal(false);
                          setCustomUrl('');
                        }
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl transition-colors"
                    >
                      Dùng
                    </button>
                  </div>
                  
                  <div className="relative">
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={fileInputRef}
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setCustomAvatar(reader.result as string);
                            setShowAvatarModal(false);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-2 border-2 border-dashed border-gray-700 hover:border-emerald-500/50 hover:bg-emerald-500/5 text-gray-400 hover:text-emerald-400 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      Tải ảnh từ máy tính
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 grid grid-cols-3 gap-4 max-h-[300px] overflow-y-auto">
                {avatars.map(avatar => {
                  const isUnlocked = unlockedAvatars.includes(avatar.url);
                  const isSelected = selectedAvatar === avatar.url;
                  
                  return (
                    <button
                      key={avatar.url}
                      disabled={!isUnlocked}
                      onClick={() => {
                        selectAvatar(avatar.url);
                        setShowAvatarModal(false);
                      }}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        isSelected ? 'border-emerald-500 scale-105 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 
                        isUnlocked ? 'border-gray-700 hover:border-gray-500' : 'border-gray-800 opacity-40 grayscale'
                      }`}
                    >
                      <img 
                        src={avatar.url} 
                        alt={avatar.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {!isUnlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                          <Lock size={20} className="text-white" />
                        </div>
                      )}
                      {isSelected && (
                        <div className="absolute top-1 right-1 bg-emerald-500 rounded-full p-0.5">
                          <Check size={10} className="text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="p-4 bg-gray-800/50 text-center">
                <p className="text-xs text-gray-400 italic">Hoàn thành bài học và thành tựu để mở khóa thêm avatar mới!</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
