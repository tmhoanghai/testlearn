import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGameStore, PERKS, Perk } from '../store/gameStore';
import { Gift, X, Sparkles, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Roulette({ onClose }: { onClose: () => void }) {
  const { spins, useSpin, perks: ownedPerks } = useGameStore();
  const [spinning, setSpinning] = useState(false);
  const [wonPerk, setWonPerk] = useState<Perk | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [rotation, setRotation] = useState(0);

  const handleSpin = () => {
    if (spins <= 0 || spinning) return;
    
    setSpinning(true);
    setWonPerk(null);
    setShowResult(false);
    
    const newRotation = rotation + 1800 + Math.random() * 360;
    setRotation(newRotation);
    
    setTimeout(() => {
      const perk = useSpin();
      setWonPerk(perk);
      setSpinning(false);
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

  const wheelSegments = [
    { name: 'Common', color: 'text-gray-400', bg: 'bg-gray-500', icon: '⚪' },
    { name: 'Uncommon', color: 'text-green-400', bg: 'bg-green-500', icon: '🟢' },
    { name: 'Rare', color: 'text-blue-400', bg: 'bg-blue-500', icon: '🔵' },
    { name: 'Epic', color: 'text-purple-400', bg: 'bg-purple-500', icon: '🟣' },
    { name: 'Legendary', color: 'text-yellow-400', bg: 'bg-yellow-500', icon: '🟡' },
    { name: 'Common', color: 'text-gray-400', bg: 'bg-gray-500', icon: '⚪' },
    { name: 'Uncommon', color: 'text-green-400', bg: 'bg-green-500', icon: '🟢' },
    { name: 'Rare', color: 'text-blue-400', bg: 'bg-blue-500', icon: '🔵' },
    { name: 'Epic', color: 'text-purple-400', bg: 'bg-purple-500', icon: '🟣' },
    { name: 'Legendary', color: 'text-yellow-400', bg: 'bg-yellow-500', icon: '🟡' },
  ];

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 max-w-md w-full relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
      >
        {/* Decorative background elements */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl" />

        <button 
          onClick={onClose}
          disabled={spinning}
          className="absolute top-6 right-6 text-zinc-500 hover:text-white disabled:opacity-50 z-30 transition-colors"
        >
          <X size={28} />
        </button>

        <div className="text-center mb-10 relative z-10">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block mb-2"
          >
            <Gift className="text-yellow-500 w-10 h-10 mx-auto" />
          </motion.div>
          <h2 className="text-4xl font-black text-white tracking-tighter mb-3">
            VÒNG QUAY <span className="text-yellow-500">PERK</span>
          </h2>
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-zinc-800 rounded-full border border-zinc-700 shadow-inner">
            <Sparkles className="text-yellow-500 w-4 h-4" />
            <span className="text-sm font-black text-zinc-300 uppercase tracking-widest">
              Lượt quay: <span className="text-yellow-500">{spins}</span>
            </span>
          </div>
        </div>

        <div className="relative w-72 h-72 mx-auto mb-12">
          {/* Outer Glow */}
          <div className="absolute inset-[-20px] bg-yellow-500/5 rounded-full blur-2xl animate-pulse" />
          
          {/* Pointer */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-10 h-10">
            <motion.div 
              animate={spinning ? { 
                rotate: [0, -15, 0],
                scale: [1, 1.1, 1]
              } : {}}
              transition={{ repeat: Infinity, duration: 0.15 }}
              className="relative"
            >
              <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-yellow-500 drop-shadow-[0_4px_6px_rgba(0,0,0,0.5)]" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full opacity-50" />
            </motion.div>
          </div>
          
          {/* Wheel Container */}
          <div className="relative w-full h-full p-2 rounded-full bg-zinc-800 shadow-[0_0_40px_rgba(0,0,0,0.4)] border-8 border-zinc-800 ring-4 ring-zinc-700/50">
            <motion.div 
              className="w-full h-full rounded-full overflow-hidden relative"
              animate={{ rotate: rotation }}
              transition={{ duration: 4, ease: [0.15, 0, 0.15, 1] }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <defs>
                  {wheelSegments.map((s, i) => (
                    <linearGradient key={`grad-${i}`} id={`grad-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style={{ stopColor: 'rgba(255,255,255,0.1)', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: 'rgba(0,0,0,0.1)', stopOpacity: 1 }} />
                    </linearGradient>
                  ))}
                </defs>
                {wheelSegments.map((r, i) => {
                  const angle = 360 / wheelSegments.length;
                  const startAngle = i * angle;
                  const endAngle = (i + 1) * angle;
                  
                  const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
                  const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
                  const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
                  const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);
                  
                  return (
                    <g key={`${r.name}-${i}`}>
                      <path
                        d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                        className={`${r.bg} transition-opacity duration-300`}
                        fillOpacity="0.95"
                      />
                      <path
                        d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                        fill={`url(#grad-${i})`}
                      />
                      <text
                        x="72"
                        y="50"
                        transform={`rotate(${startAngle + angle/2} 50 50)`}
                        fill="white"
                        fontSize="3.5"
                        fontWeight="900"
                        textAnchor="middle"
                        className="uppercase tracking-tighter drop-shadow-md"
                      >
                        {r.name}
                      </text>
                    </g>
                  );
                })}
                {/* Spokes */}
                {wheelSegments.map((_, i) => {
                  const angle = (i * 360) / wheelSegments.length;
                  const x2 = 50 + 50 * Math.cos((Math.PI * angle) / 180);
                  const y2 = 50 + 50 * Math.sin((Math.PI * angle) / 180);
                  return (
                    <line 
                      key={`spoke-${i}`}
                      x1="50" y1="50" x2={x2} y2={y2}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="0.5"
                    />
                  );
                })}
              </svg>
            </motion.div>

            {/* Center Hub */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 bg-zinc-900 rounded-full shadow-2xl flex items-center justify-center z-30 border-4 border-zinc-800">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-600 rounded-full flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)]">
                  <Trophy className="text-white w-5 h-5 drop-shadow-md" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4">
          <button
            onClick={handleSpin}
            disabled={spins <= 0 || spinning}
            className="group relative w-full py-5 bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-500 bg-[length:200%_auto] animate-gradient-x hover:scale-[1.02] active:scale-95 text-black font-black rounded-[1.5rem] text-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_10px_30px_rgba(234,179,8,0.4)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10 flex items-center justify-center gap-3">
              {spinning ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles size={24} />
                  </motion.div>
                  ĐANG QUAY...
                </>
              ) : (
                'QUAY NGAY!'
              )}
            </span>
          </button>
          
          <p className="text-center mt-6 text-zinc-500 text-xs font-bold uppercase tracking-[0.2em]">
            Cơ hội nhận Perk hiếm lên đến 3%
          </p>
        </div>

        <AnimatePresence>
          {showResult && wonPerk && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-zinc-950/95 flex items-center justify-center p-8 text-center z-40 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.5, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full"
              >
                <div className={`w-32 h-32 mx-auto mb-8 rounded-[2.5rem] flex items-center justify-center ${wonPerk.color} shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative group`}>
                  <div className="absolute inset-0 bg-white/20 rounded-[2.5rem] animate-pulse" />
                  <Sparkles className="text-white w-16 h-16 relative z-10" />
                  
                  {/* Rarity Badge */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-zinc-900 border border-zinc-700 px-4 py-1 rounded-full shadow-xl">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${wonPerk.color.replace('bg-', 'text-')}`}>
                      {wonPerk.rarity}
                    </span>
                  </div>
                </div>

                <h3 className="text-zinc-500 font-black uppercase tracking-[0.3em] text-xs mb-3">Bạn đã nhận được</h3>
                <h2 className={`text-4xl font-black mb-6 tracking-tighter ${wonPerk.color.replace('bg-', 'text-')}`}>
                  {wonPerk.name}
                </h2>
                
                <div className="bg-zinc-900/50 rounded-3xl p-6 mb-10 border border-zinc-800 shadow-inner">
                  <p className="text-zinc-300 italic text-xl leading-relaxed font-medium">
                    "{wonPerk.description}"
                  </p>
                </div>

                <button
                  onClick={() => {
                    setShowResult(false);
                    onClose();
                  }}
                  className="w-full py-5 bg-white text-black font-black rounded-2xl hover:bg-zinc-200 active:scale-95 transition-all text-xl shadow-2xl"
                >
                  TUYỆT VỜI!
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
