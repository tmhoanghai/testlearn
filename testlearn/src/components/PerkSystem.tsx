import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_PERKS, Perk, Rarity, RARITY_COLORS } from '../data/perks';
import { Sparkles, Gift, Trophy, X } from 'lucide-react';

const PerkSystem: React.FC = () => {
  const [userPerks, setUserPerks] = useState<Perk[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showReward, setShowReward] = useState<Perk | null>(null);
  const [spinResult, setSpinResult] = useState<Rarity | null>(null);

  useEffect(() => {
    const savedPerks = localStorage.getItem('user_perks');
    if (savedPerks) {
      setUserPerks(JSON.parse(savedPerks));
    }
  }, []);

  const savePerks = (perks: Perk[]) => {
    localStorage.setItem('user_perks', JSON.stringify(perks));
    setUserPerks(perks);
  };

  const getRandomRarity = (): Rarity => {
    const rand = Math.random() * 100;
    if (rand < 50) return 'Common';
    if (rand < 75) return 'Uncommon';
    if (rand < 90) return 'Rare';
    if (rand < 97) return 'Epic';
    return 'Legendary';
  };

  const handleSpin = () => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    setSpinResult(null);
    setShowReward(null);

    // Simulate spin duration
    setTimeout(() => {
      const rarity = getRandomRarity();
      const possiblePerks = ALL_PERKS.filter(p => p.rarity === rarity);
      const reward = possiblePerks[Math.floor(Math.random() * possiblePerks.length)];
      
      setSpinResult(rarity);
      setIsSpinning(false);
      setShowReward(reward);
      
      // Add to user perks if not already owned (or just add)
      if (!userPerks.find(p => p.id === reward.id)) {
        savePerks([...userPerks, reward]);
      }
    }, 2000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold flex items-center gap-2">
          <Trophy className="text-yellow-500" /> Hệ thống Perk
        </h2>
        <div className="flex gap-2">
          {Object.entries(RARITY_COLORS).map(([rarity, color]) => (
            <span 
              key={rarity} 
              className="px-2 py-1 rounded text-xs font-bold text-white"
              style={{ backgroundColor: color }}
            >
              {rarity}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Spin Section */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-20" />
          
          <div className="relative w-48 h-48 mb-8">
            <motion.div
              animate={isSpinning ? { rotate: 360 * 5 } : { rotate: 0 }}
              transition={isSpinning ? { duration: 2, ease: "easeInOut" } : { duration: 0 }}
              className="w-full h-full rounded-full border-8 border-gray-100 flex items-center justify-center bg-gray-50 shadow-inner"
            >
              <Gift size={64} className={isSpinning ? "text-blue-500" : "text-gray-300"} />
            </motion.div>
            
            {/* Pointer */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-8 bg-red-500 clip-path-triangle" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
          </div>

          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className={`px-8 py-3 rounded-full font-bold text-white transition-all shadow-lg ${
              isSpinning ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95'
            }`}
          >
            {isSpinning ? 'Đang quay...' : 'Quay Perk Mới!'}
          </button>

          <p className="mt-4 text-sm text-gray-500 italic">Thử vận may của bạn ngay!</p>
        </div>

        {/* Inventory Section */}
        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-200">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Sparkles className="text-purple-500" /> Túi đồ của bạn ({userPerks.length})
          </h3>
          
          <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {userPerks.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p>Bạn chưa có Perk nào. Hãy quay thử nhé!</p>
              </div>
            ) : (
              userPerks.map((perk, idx) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={`${perk.id}-${idx}`}
                  className="bg-white p-4 rounded-2xl shadow-sm border-l-4 flex items-center justify-between"
                  style={{ borderLeftColor: perk.color }}
                >
                  <div>
                    <h4 className="font-bold text-gray-900">{perk.name}</h4>
                    <p className="text-sm text-gray-500">{perk.description}</p>
                  </div>
                  <span 
                    className="text-[10px] uppercase font-black px-2 py-1 rounded-full text-white"
                    style={{ backgroundColor: perk.color }}
                  >
                    {perk.rarity}
                  </span>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Reward Modal */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative"
            >
              <button 
                onClick={() => setShowReward(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-400" />
              </button>

              <div 
                className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
                style={{ backgroundColor: showReward.color }}
              >
                <Trophy size={48} className="text-white" />
              </div>

              <h2 className="text-sm font-black uppercase tracking-widest mb-2" style={{ color: showReward.color }}>
                {showReward.rarity} REWARD!
              </h2>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{showReward.name}</h3>
              <p className="text-gray-600 mb-8">{showReward.description}</p>

              <button
                onClick={() => setShowReward(null)}
                className="w-full py-3 rounded-2xl font-bold text-white transition-all shadow-md"
                style={{ backgroundColor: showReward.color }}
              >
                Tuyệt vời!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PerkSystem;
