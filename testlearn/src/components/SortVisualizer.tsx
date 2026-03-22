import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

type SortAlgorithm = 'bubble' | 'selection' | 'quick';

export default function SortVisualizer() {
  const [array, setArray] = useState<number[]>([]);
  const [algorithm, setAlgorithm] = useState<SortAlgorithm>('bubble');
  const [isPlaying, setIsPlaying] = useState(false);
  const [comparing, setComparing] = useState<number[]>([]);
  const [swapping, setSwapping] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [speed, setSpeed] = useState(300);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  const generateArray = () => {
    const newArr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 90) + 10);
    setArray(newArr);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setIsPlaying(false);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  useEffect(() => {
    generateArray();
    return () => {
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []);

  const sleep = (ms: number, signal: AbortSignal) => {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(resolve, ms);
      signal.addEventListener('abort', () => {
        clearTimeout(timeout);
        reject(new Error('Aborted'));
      });
    });
  };

  const bubbleSort = async (arr: number[], signal: AbortSignal) => {
    let n = arr.length;
    let newArr = [...arr];
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparing([j, j + 1]);
        await sleep(speed, signal);
        if (newArr[j] > newArr[j + 1]) {
          setSwapping([j, j + 1]);
          await sleep(speed, signal);
          let temp = newArr[j];
          newArr[j] = newArr[j + 1];
          newArr[j + 1] = temp;
          setArray([...newArr]);
        }
        setSwapping([]);
      }
      setSorted(prev => [...prev, n - i - 1]);
    }
    setSorted(prev => [...prev, 0]);
    setComparing([]);
    setIsPlaying(false);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const selectionSort = async (arr: number[], signal: AbortSignal) => {
    let n = arr.length;
    let newArr = [...arr];
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        setComparing([minIdx, j]);
        await sleep(speed, signal);
        if (newArr[j] < newArr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        setSwapping([i, minIdx]);
        await sleep(speed, signal);
        let temp = newArr[i];
        newArr[i] = newArr[minIdx];
        newArr[minIdx] = temp;
        setArray([...newArr]);
      }
      setSwapping([]);
      setSorted(prev => [...prev, i]);
    }
    setSorted(prev => [...prev, n - 1]);
    setComparing([]);
    setIsPlaying(false);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handlePlay = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setSorted([]);
    setComparing([]);
    setSwapping([]);
    
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    try {
      if (algorithm === 'bubble') {
        await bubbleSort([...array], signal);
      } else if (algorithm === 'selection') {
        await selectionSort([...array], signal);
      }
    } catch (e) {
      console.log('Sorting aborted');
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsPlaying(false);
    setComparing([]);
    setSwapping([]);
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-6">
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="text-emerald-500">▶</span> Minh họa Thuật toán
        </h3>
        <div className="flex items-center gap-3">
          <select 
            value={algorithm} 
            onChange={(e) => setAlgorithm(e.target.value as SortAlgorithm)}
            disabled={isPlaying}
            className="bg-gray-800 text-gray-300 border border-gray-700 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
          </select>
          
          <button 
            onClick={isPlaying ? handleStop : handlePlay}
            className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg transition-colors"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button 
            onClick={generateArray}
            disabled={isPlaying}
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 p-2 rounded-lg transition-colors disabled:opacity-50"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      <div className="h-64 flex items-end justify-center gap-2">
        <AnimatePresence>
          {array.map((val, idx) => {
            let bgColor = "bg-emerald-500";
            if (sorted.includes(idx)) bgColor = "bg-purple-500";
            else if (swapping.includes(idx)) bgColor = "bg-red-500";
            else if (comparing.includes(idx)) bgColor = "bg-yellow-500";

            return (
              <motion.div
                key={idx}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`w-10 rounded-t-md flex items-start justify-center pt-2 font-mono text-xs font-bold text-black ${bgColor}`}
                style={{ height: `${val}%` }}
              >
                {val}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      <div className="flex justify-center gap-6 mt-6 text-xs text-gray-400">
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-500 rounded-sm"></div> Đang so sánh</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-red-500 rounded-sm"></div> Đang hoán đổi</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500 rounded-sm"></div> Đã sắp xếp</div>
      </div>
    </div>
  );
}
