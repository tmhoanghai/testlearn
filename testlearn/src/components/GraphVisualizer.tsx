import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

type GraphAlgorithm = 'bfs' | 'dfs';

interface Node {
  id: number;
  x: number;
  y: number;
}

interface Edge {
  u: number;
  v: number;
}

export default function GraphVisualizer() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [algorithm, setAlgorithm] = useState<GraphAlgorithm>('bfs');
  const [isPlaying, setIsPlaying] = useState(false);
  const [visited, setVisited] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);
  const [queue, setQueue] = useState<number[]>([]);
  
  const abortControllerRef = useRef<AbortController | null>(null);

  const generateGraph = () => {
    // Simple predefined graph
    const newNodes = [
      { id: 0, x: 200, y: 50 },
      { id: 1, x: 100, y: 150 },
      { id: 2, x: 300, y: 150 },
      { id: 3, x: 50, y: 250 },
      { id: 4, x: 150, y: 250 },
      { id: 5, x: 250, y: 250 },
      { id: 6, x: 350, y: 250 },
    ];
    const newEdges = [
      { u: 0, v: 1 }, { u: 0, v: 2 },
      { u: 1, v: 3 }, { u: 1, v: 4 },
      { u: 2, v: 5 }, { u: 2, v: 6 },
    ];
    setNodes(newNodes);
    setEdges(newEdges);
    setVisited([]);
    setCurrent(null);
    setQueue([]);
    setIsPlaying(false);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  useEffect(() => {
    generateGraph();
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

  const bfs = async (signal: AbortSignal) => {
    let q = [0];
    let vis = [0];
    setVisited([...vis]);
    setQueue([...q]);

    while (q.length > 0) {
      let u = q.shift()!;
      setCurrent(u);
      setQueue([...q]);
      await sleep(800, signal);

      for (let edge of edges) {
        let v = edge.u === u ? edge.v : edge.v === u ? edge.u : -1;
        if (v !== -1 && !vis.includes(v)) {
          vis.push(v);
          q.push(v);
          setVisited([...vis]);
          setQueue([...q]);
          await sleep(400, signal);
        }
      }
      setCurrent(null);
    }
    setIsPlaying(false);
  };

  const dfs = async (signal: AbortSignal) => {
    let vis: number[] = [];
    let stack = [0];
    
    while(stack.length > 0) {
      let u = stack.pop()!;
      if (!vis.includes(u)) {
        vis.push(u);
        setVisited([...vis]);
        setCurrent(u);
        await sleep(800, signal);
        
        // Push neighbors in reverse order for correct visual DFS
        let neighbors = [];
        for (let edge of edges) {
           let v = edge.u === u ? edge.v : edge.v === u ? edge.u : -1;
           if (v !== -1 && !vis.includes(v)) neighbors.push(v);
        }
        for(let i = neighbors.length - 1; i >= 0; i--) {
          stack.push(neighbors[i]);
        }
      }
      setCurrent(null);
    }
    setIsPlaying(false);
  };

  const handlePlay = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setVisited([]);
    setCurrent(null);
    setQueue([]);
    
    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    try {
      if (algorithm === 'bfs') {
        await bfs(signal);
      } else if (algorithm === 'dfs') {
        await dfs(signal);
      }
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Traversal aborted');
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsPlaying(false);
    setCurrent(null);
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 my-6">
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="text-emerald-500">▶</span> Minh họa Đồ thị
        </h3>
        <div className="flex items-center gap-3">
          <select 
            value={algorithm} 
            onChange={(e) => setAlgorithm(e.target.value as GraphAlgorithm)}
            disabled={isPlaying}
            className="bg-gray-800 text-gray-300 border border-gray-700 rounded-lg px-3 py-1.5 text-sm outline-none focus:border-emerald-500"
          >
            <option value="bfs">BFS (Chiều rộng)</option>
            <option value="dfs">DFS (Chiều sâu)</option>
          </select>
          
          <button 
            onClick={isPlaying ? handleStop : handlePlay}
            className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg transition-colors"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button 
            onClick={generateGraph}
            disabled={isPlaying}
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 p-2 rounded-lg transition-colors disabled:opacity-50"
          >
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      <div className="relative h-80 bg-gray-950 rounded-xl border border-gray-800 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {edges.map((edge, i) => {
            const u = nodes.find(n => n.id === edge.u);
            const v = nodes.find(n => n.id === edge.v);
            if (!u || !v) return null;
            
            const isVisited = visited.includes(u.id) && visited.includes(v.id);
            
            return (
              <line 
                key={i} 
                x1={u.x} y1={u.y} x2={v.x} y2={v.y} 
                stroke={isVisited ? "#10b981" : "#374151"} 
                strokeWidth="3" 
                className="transition-colors duration-500"
              />
            );
          })}
        </svg>

        {nodes.map(node => {
          let bgColor = "bg-gray-800 border-gray-600 text-gray-400";
          if (current === node.id) bgColor = "bg-yellow-500 border-yellow-400 text-black scale-125 z-10 shadow-lg shadow-yellow-500/50";
          else if (visited.includes(node.id)) bgColor = "bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/20";
          else if (queue.includes(node.id)) bgColor = "bg-purple-500 border-purple-400 text-white";

          return (
            <motion.div
              key={node.id}
              layout
              style={{ left: node.x - 20, top: node.y - 20 }}
              className={`absolute w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold font-mono transition-all duration-300 ${bgColor}`}
            >
              {node.id}
            </motion.div>
          );
        })}
      </div>
      
      <div className="flex justify-center gap-6 mt-6 text-xs text-gray-400">
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-yellow-500 rounded-full"></div> Đang xét</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Đã duyệt</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500 rounded-full"></div> Trong hàng đợi/ngăn xếp</div>
      </div>
    </div>
  );
}
