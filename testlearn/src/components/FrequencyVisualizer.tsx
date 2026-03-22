import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';

export default function FrequencyVisualizer() {
  const [array, setArray] = useState<number[]>([1, 2, 1, 3, 2, 1]);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [step, setStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const reset = () => {
    setCounts({});
    setStep(-1);
    setIsPlaying(false);
  };

  useEffect(() => {
    reset();
  }, [array]);

  const nextStep = () => {
    if (step < array.length - 1) {
      const next = step + 1;
      const val = array[next];
      setCounts(prev => ({
        ...prev,
        [val]: (prev[val] || 0) + 1
      }));
      setStep(next);
    } else {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    let timer: any;
    if (isPlaying && step < array.length - 1) {
      timer = setTimeout(nextStep, 800);
    } else {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, step]);

  const uniqueValues = Array.from(new Set(array)).sort();

  return (
    <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 my-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          Minh họa Đếm tần suất
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
          >
            {isPlaying ? 'Pause' : <Play size={18} />}
          </button>
          <button
            onClick={reset}
            className="p-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {/* Input Array */}
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Mảng đầu vào</p>
          <div className="flex gap-2 flex-wrap">
            {array.map((val, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: step === i ? 1.2 : 1,
                  backgroundColor: step === i ? '#10b981' : '#1f2937',
                  borderColor: step === i ? '#34d399' : '#374151'
                }}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold border transition-colors"
              >
                {val}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Frequency Table */}
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Bảng tần suất (Count Map)</p>
          <div className="grid grid-cols-3 gap-4">
            {uniqueValues.map(val => (
              <motion.div
                key={val}
                animate={{
                  backgroundColor: step >= 0 && array[step] === val ? '#064e3b' : '#111827',
                  borderColor: step >= 0 && array[step] === val ? '#10b981' : '#1f2937'
                }}
                className="p-3 rounded-xl border flex flex-col items-center justify-center"
              >
                <span className="text-gray-400 text-xs mb-1">Giá trị</span>
                <span className="text-white font-bold text-xl">{val}</span>
                <div className="w-full h-px bg-gray-800 my-2" />
                <span className="text-gray-400 text-xs mb-1">Số lần</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={counts[val] || 0}
                    initial={{ scale: 1.5, color: '#10b981' }}
                    animate={{ scale: 1, color: '#fff' }}
                    className="text-white font-black text-2xl"
                  >
                    {counts[val] || 0}
                  </motion.span>
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Current Action */}
        {step >= 0 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
              {array[step]}
            </div>
            <p className="text-emerald-300 text-sm">
              Đang đếm giá trị <span className="font-bold">{array[step]}</span>: 
              Tăng <span className="font-mono">cnt[{array[step]}]</span> lên 1.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
