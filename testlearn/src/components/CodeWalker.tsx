import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, StepForward, RotateCcw } from 'lucide-react';
import Editor, { useMonaco } from '@monaco-editor/react';
import confetti from 'canvas-confetti';

export interface Step {
  line: number;
  explanation: string;
  variables?: Record<string, string>;
}

interface CodeWalkerProps {
  code: string;
  steps: Step[];
}

export default function CodeWalker({ code, steps }: CodeWalkerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const editorRef = useRef<any>(null);
  const monaco = useMonaco();
  const decorationsRef = useRef<string[]>([]);

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      const nextIndex = currentStepIndex + 1;
      setCurrentStepIndex(nextIndex);
      if (nextIndex === steps.length - 1) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(-1);
  };

  const currentStep = currentStepIndex >= 0 ? steps[currentStepIndex] : null;

  useEffect(() => {
    if (editorRef.current && monaco) {
      if (currentStep) {
        decorationsRef.current = editorRef.current.deltaDecorations(
          decorationsRef.current,
          [
            {
              range: new monaco.Range(currentStep.line, 1, currentStep.line, 1),
              options: {
                isWholeLine: true,
                className: 'bg-emerald-500/20 border-l-4 border-emerald-500',
              },
            },
          ]
        );
        editorRef.current.revealLineInCenter(currentStep.line);
      } else {
        decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, []);
      }
    }
  }, [currentStep, monaco]);

  const handleEditorDidMount = (editor: any) => {
    editorRef.current = editor;
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden my-6">
      <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
        <h3 className="font-bold text-white flex items-center gap-2">
          <Play size={18} className="text-emerald-500" /> Chạy code từng bước
        </h3>
        <div className="flex gap-2">
          <button
            onClick={handleReset}
            disabled={currentStepIndex === -1}
            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-gray-300 disabled:opacity-50 transition-colors"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={handleNext}
            disabled={currentStepIndex === steps.length - 1}
            className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white font-bold text-sm disabled:opacity-50 transition-colors"
          >
            <StepForward size={16} /> {currentStepIndex === -1 ? 'Bắt đầu' : 'Tiếp theo'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2 border-b lg:border-b-0 lg:border-r border-gray-800 relative">
          <Editor
            height="300px"
            defaultLanguage="cpp"
            theme="vs-dark"
            value={code}
            options={{ 
              readOnly: true, 
              minimap: { enabled: false }, 
              fontSize: 14,
              scrollBeyondLastLine: false,
            }}
            onMount={handleEditorDidMount}
          />
        </div>

        <div className="p-4 bg-gray-900/50">
          <h4 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">Trạng thái</h4>
          
          {currentStep ? (
            <motion.div
              key={currentStepIndex}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="mb-6">
                <p className="text-emerald-400 font-bold mb-2">Dòng {currentStep.line}:</p>
                <p className="text-gray-300 text-sm leading-relaxed">{currentStep.explanation}</p>
              </div>

              {currentStep.variables && Object.keys(currentStep.variables).length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-500 mb-2 uppercase">Biến</p>
                  <div className="space-y-2">
                    {Object.entries(currentStep.variables).map(([name, value]) => (
                      <div key={name} className="flex justify-between items-center bg-gray-800 px-3 py-2 rounded border border-gray-700">
                        <span className="font-mono text-indigo-400 text-sm">{name}</span>
                        <span className="font-mono text-white text-sm">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="text-gray-500 text-sm italic text-center mt-10">
              Nhấn "Bắt đầu" để xem code chạy từng bước.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
