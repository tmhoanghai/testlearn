import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw } from 'lucide-react';

export default function PrefixSumVisualizer() {
  const [array, setArray] = useState<number[]>([1, 2, 3, 4, 5]);
  const [prefixSum, setPrefixSum] = useState<number[]>([]);
  const [step, setStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  const reset = () => {
    setPrefixSum(new Array(array.length + 1).fill(0));
    setStep(-1);
    setIsPlaying(false);
  };

  useEffect(() => {
    reset();
  }, [array]);

  const nextStep = () => {
    if (step < array.length - 1) {
      const next = step + 1;
      const newPrefix = [...prefixSum];
      newPrefix[next + 1] = newPrefix[next] + array[next];
      setPrefixSum(newPrefix);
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

  return (
    <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 my-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
          Minh họa Prefix Sum
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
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
        {/* Original Array */}
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Mảng gốc (A)</p>
          <div className="flex gap-2">
            {array.map((val, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: step === i ? 1.1 : 1,
                  backgroundColor: step === i ? '#6366f1' : '#1f2937'
                }}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold border border-gray-700"
              >
                {val}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Prefix Sum Array */}
        <div>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Mảng cộng dồn (P)</p>
          <div className="flex gap-2">
            {prefixSum.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ 
                  opacity: i <= step + 1 ? 1 : 0.3, 
                  y: 0,
                  backgroundColor: i === step + 1 ? '#10b981' : '#111827'
                }}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold border border-gray-700"
              >
                {val}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Formula */}
        {step >= 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4"
          >
            <p className="text-indigo-300 text-sm font-mono">
              P[{step + 1}] = P[{step}] + A[{step}]
              <br />
              {prefixSum[step + 1]} = {prefixSum[step]} + {array[step]}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
