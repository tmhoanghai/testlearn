import React from 'react';
import { motion } from 'motion/react';
import { useGameStore, PERKS, Perk } from '../store/gameStore';
import { Shield, Zap, Sparkles, Check, Lock } from 'lucide-react';

export const PerkInventory: React.FC = () => {
  const { perks: ownedPerkIds, equippedPerks: equippedPerkIds, toggleEquipPerk } = useGameStore();

  const ownedPerks = PERKS.filter(p => ownedPerkIds.includes(p.id));
  const equippedPerks = PERKS.filter(p => equippedPerkIds.includes(p.id));

  return (
    <div className="space-y-8">
      {/* Equipped Perks */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap className="text-yellow-400" />
            Perks Đang Trang Bị ({equippedPerks.length}/3)
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map(index => {
            const perk = equippedPerks[index];
            return (
              <div 
                key={index}
                className={`
                  h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-4 transition-all
                  ${perk 
                    ? `border-transparent ${perk.color} shadow-lg` 
                    : 'border-white/10 bg-white/5 text-gray-500'}
                `}
              >
                {perk ? (
                  <>
                    <div className="font-bold text-white text-center mb-1">{perk.name}</div>
                    <div className="text-[10px] text-white/80 text-center line-clamp-2">{perk.description}</div>
                    <button 
                      onClick={() => toggleEquipPerk(perk.id)}
                      className="mt-2 text-[10px] font-black uppercase tracking-widest bg-black/20 px-2 py-1 rounded hover:bg-black/40"
                    >
                      Tháo ra
                    </button>
                  </>
                ) : (
                  <div className="text-sm italic">Trống</div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* All Perks */}
      <section>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Shield className="text-blue-400" />
          Bộ Sưu Tập Perks
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {PERKS.map(perk => {
            const isOwned = ownedPerkIds.includes(perk.id);
            const isEquipped = equippedPerkIds.includes(perk.id);
            
            return (
              <motion.div
                key={perk.id}
                whileHover={isOwned ? { scale: 1.05, y: -5 } : {}}
                className={`
                  relative aspect-square rounded-2xl p-3 flex flex-col items-center justify-center text-center transition-all
                  ${isOwned 
                    ? `${perk.color} shadow-lg cursor-pointer` 
                    : 'bg-zinc-800/50 border border-white/5 opacity-50 grayscale'}
                `}
                onClick={() => isOwned && toggleEquipPerk(perk.id)}
              >
                {!isOwned && <Lock className="absolute top-2 right-2 w-4 h-4 text-gray-600" />}
                {isEquipped && (
                  <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
                    <Check className="w-3 h-3 text-green-600 stroke-[4px]" />
                  </div>
                )}
                
                <div className="w-10 h-10 mb-2 rounded-xl bg-black/20 flex items-center justify-center">
                  <Sparkles className="text-white w-6 h-6" />
                </div>
                
                <div className="text-[10px] font-black uppercase tracking-tighter text-white mb-1 line-clamp-1">
                  {perk.name}
                </div>
                
                <div className="text-[8px] text-white/70 font-bold uppercase">
                  {perk.rarity}
                </div>

                {isOwned && (
                  <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity bg-black/60 rounded-2xl flex items-center justify-center p-2">
                    <p className="text-[8px] text-white font-medium leading-tight">
                      {perk.description}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
