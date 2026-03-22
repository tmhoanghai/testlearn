import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGameStore, PERKS, Perk } from '../store/gameStore';
import { Star, Sparkles, Trophy, RotateCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export const PerkSpin: React.FC = () => {
  const { spins, useSpin, perks: ownedPerks } = useGameStore();
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonPerk, setWonPerk] = useState<Perk | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (spins <= 0 || isSpinning) return;

    setIsSpinning(true);
    setWonPerk(null);
    setShowResult(false);

    // Random rotation (at least 5 full turns + random)
    const newRotation = rotation + 1800 + Math.random() * 360;
    setRotation(newRotation);

    // Simulate spin time
    setTimeout(() => {
      const perk = useSpin();
      setWonPerk(perk);
      setIsSpinning(false);
      setShowResult(true);

      if (perk) {
        if (perk.rarity === 'Legendary') {
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#EAB308', '#FFFFFF', '#FACC15']
          });
        } else if (perk.rarity === 'Epic') {
          confetti({
            particleCount: 100,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#A855F7', '#FFFFFF', '#D8B4FE']
          });
        } else {
          confetti({
            particleCount: 50,
            spread: 50,
            origin: { y: 0.6 }
          });
        }
      }
    }, 4000);
  };

  const rarities = [
    { name: 'Common', color: 'text-gray-400', bg: 'bg-gray-500' },
    { name: 'Uncommon', color: 'text-green-400', bg: 'bg-green-500' },
    { name: 'Rare', color: 'text-blue-400', bg: 'bg-blue-500' },
    { name: 'Epic', color: 'text-purple-400', bg: 'bg-purple-500' },
    { name: 'Legendary', color: 'text-yellow-400', bg: 'bg-yellow-500' },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-black/40 rounded-3xl border border-white/10 backdrop-blur-xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
          <Sparkles className="text-yellow-400" />
          Vòng Quay May Mắn
          <Sparkles className="text-yellow-400" />
        </h2>
        <p className="text-gray-400">Sử dụng lượt quay để nhận các Perk quyền năng!</p>
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/20 rounded-full border border-yellow-500/30">
          <RotateCw className="w-5 h-5 text-yellow-500" />
          <span className="font-bold text-yellow-500">Lượt quay còn lại: {spins}</span>
        </div>
      </div>

      <div className="relative w-72 h-72 mb-12">
        {/* Pointer */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-10 h-10 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]">
          <motion.div 
            animate={isSpinning ? { y: [0, -5, 0] } : {}}
            transition={{ repeat: Infinity, duration: 0.2 }}
            className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-yellow-500" 
          />
        </div>

        {/* Wheel Container */}
        <div className="relative w-full h-full p-2 rounded-full bg-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-zinc-700">
          <motion.div
            className="w-full h-full rounded-full overflow-hidden relative"
            animate={{ rotate: rotation }}
            transition={{ duration: 4, ease: [0.15, 0, 0.15, 1] }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              {rarities.map((r, i) => {
                const angle = 360 / rarities.length;
                const startAngle = i * angle;
                const endAngle = (i + 1) * angle;
                
                // SVG Arc calculation
                const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
                const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
                const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);
                
                return (
                  <g key={r.name}>
                    <path
                      d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                      className={`${r.bg} opacity-90 stroke-black/20 stroke-[0.5]`}
                    />
                    <text
                      x="75"
                      y="50"
                      transform={`rotate(${startAngle + angle/2} 50 50)`}
                      fill="white"
                      fontSize="4"
                      fontWeight="900"
                      textAnchor="middle"
                      className="uppercase tracking-tighter"
                      style={{ textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}
                    >
                      {r.name}
                    </text>
                  </g>
                );
              })}
            </svg>
            
            {/* Inner Ring */}
            <div className="absolute inset-0 rounded-full border-[12px] border-black/10 pointer-events-none" />
          </motion.div>

          {/* Center Hub */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 bg-zinc-900 rounded-full shadow-2xl flex items-center justify-center z-30 border-4 border-zinc-700">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-inner">
                <Trophy className="text-white w-6 h-6 drop-shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={spins <= 0 || isSpinning}
        className={`
          px-12 py-4 rounded-2xl font-bold text-xl transition-all shadow-lg
          ${spins > 0 && !isSpinning 
            ? 'bg-yellow-500 text-black hover:scale-105 active:scale-95' 
            : 'bg-gray-700 text-gray-400 cursor-not-allowed'}
        `}
      >
        {isSpinning ? 'Đang quay...' : 'QUAY NGAY!'}
      </button>

      <AnimatePresence>
        {showResult && wonPerk && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <div className="bg-zinc-900 rounded-3xl p-8 border border-white/10 max-w-sm w-full text-center shadow-2xl">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center ${wonPerk.color} shadow-lg`}>
                <Star className="text-white w-10 h-10 fill-current" />
              </div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Chúc mừng! Bạn nhận được</h3>
              <h2 className={`text-2xl font-black mb-4 ${wonPerk.color.replace('bg-', 'text-')}`}>
                {wonPerk.name}
              </h2>
              <div className="bg-black/40 rounded-2xl p-4 mb-6 border border-white/5">
                <p className="text-gray-300 italic">"{wonPerk.description}"</p>
                <div className="mt-2 text-xs font-bold text-gray-500 uppercase">
                  Độ hiếm: {wonPerk.rarity}
                </div>
              </div>
              <button
                onClick={() => setShowResult(false)}
                className="w-full py-4 bg-white text-black rounded-2xl font-bold hover:bg-gray-200 transition-colors"
              >
                TUYỆT VỜI!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-12 grid grid-cols-5 gap-4 w-full">
        {rarities.map(r => (
          <div key={r.name} className="text-center">
            <div className={`text-xs font-bold ${r.color}`}>{r.name}</div>
            <div className="text-[10px] text-gray-500">
              {PERKS.filter(p => p.rarity === r.name).length} Perks
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
