import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

export default function SearchVisualizer() {
  const [array, setArray] = useState<number[]>([1, 3, 5, 7, 9, 11, 13, 15, 17, 19]);
  const [target, setTarget] = useState(13);
  const [left, setLeft] = useState(-1);
  const [right, setRight] = useState(-1);
  const [mid, setMid] = useState(-1);
  const [found, setFound] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);

  const reset = () => {
    setLeft(0);
    setRight(array.length - 1);
    setMid(-1);
    setFound(false);
    setIsPlaying(false);
    setStep(0);
  };

  useEffect(() => {
    reset();
  }, []);

  const nextStep = () => {
    if (found || left > right) {
      setIsPlaying(false);
      return;
    }

    const m = Math.floor(left + (right - left) / 2);
    setMid(m);
    setStep(s => s + 1);

    if (array[m] === target) {
      setFound(true);
      setIsPlaying(false);
    } else if (array[m] < target) {
      setLeft(m + 1);
    } else {
      setRight(m - 1);
    }
  };

  useEffect(() => {
    let timer: any;
    if (isPlaying && !found && left <= right) {
      timer = setTimeout(nextStep, 1000);
    } else {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, left, right, found]);

  return (
    <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800 my-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          Minh họa Binary Search
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors disabled:opacity-50"
            disabled={found || left > right}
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

      <div className="mb-6 flex items-center gap-4 bg-gray-800/50 p-3 rounded-xl border border-gray-700">
        <span className="text-sm text-gray-400">Tìm giá trị:</span>
        <span className="text-xl font-black text-blue-400">{target}</span>
        <div className="h-4 w-px bg-gray-700" />
        <span className="text-sm text-gray-400">Bước:</span>
        <span className="text-xl font-black text-white">{step}</span>
      </div>

      <div className="flex gap-2 justify-center mb-12 overflow-x-auto py-4">
        {array.map((val, i) => {
          const isRange = i >= left && i <= right;
          const isMid = i === mid;
          const isTarget = val === target && found && isMid;

          return (
            <div key={i} className="flex flex-col items-center gap-2">
              <motion.div
                animate={{
                  scale: isMid ? 1.2 : 1,
                  backgroundColor: isTarget ? '#10b981' : isMid ? '#3b82f6' : isRange ? '#1e293b' : '#0f172a',
                  borderColor: isTarget ? '#34d399' : isMid ? '#60a5fa' : isRange ? '#334155' : '#1e293b',
                  opacity: isRange ? 1 : 0.3
                }}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold border-2 transition-colors relative"
              >
                {val}
                {i === left && (
                  <div className="absolute -top-6 text-[10px] font-bold text-blue-400 uppercase">Left</div>
                )}
                {i === right && (
                  <div className="absolute -bottom-6 text-[10px] font-bold text-red-400 uppercase">Right</div>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {mid !== -1 && (
          <motion.div
            key={mid}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                {array[mid]}
              </div>
              <div className="text-sm">
                {array[mid] === target ? (
                  <p className="text-emerald-400 font-bold">Tìm thấy {target} tại vị trí {mid}!</p>
                ) : array[mid] < target ? (
                  <p className="text-blue-300">
                    {array[mid]} &lt; {target} → Bỏ nửa bên trái, tìm từ vị trí {mid + 1} đến {right}.
                  </p>
                ) : (
                  <p className="text-blue-300">
                    {array[mid]} &gt; {target} → Bỏ nửa bên phải, tìm từ vị trí {left} đến {mid - 1}.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {left > right && !found && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-center font-bold"
        >
          Không tìm thấy giá trị {target} trong mảng!
        </motion.div>
      )}
    </div>
  );
}
