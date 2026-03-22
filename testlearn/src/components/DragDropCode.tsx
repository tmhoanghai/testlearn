import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface DragDropCodeProps {
  codeTemplate: string; // Use ___ for blanks
  options: string[];
  correctAnswers: string[];
  onComplete: (isCorrect: boolean) => void;
}

export default function DragDropCode({ codeTemplate, options, correctAnswers, onComplete }: DragDropCodeProps) {
  const [blanks, setBlanks] = useState<string[]>(Array(correctAnswers.length).fill(''));
  const [availableOptions, setAvailableOptions] = useState<string[]>(options);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleDragStart = (e: React.DragEvent, option: string, sourceIndex?: number) => {
    e.dataTransfer.setData('text/plain', option);
    if (sourceIndex !== undefined) {
      e.dataTransfer.setData('sourceIndex', sourceIndex.toString());
    }
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (isSubmitted) return;

    const option = e.dataTransfer.getData('text/plain');
    const sourceIndex = e.dataTransfer.getData('sourceIndex');

    const newBlanks = [...blanks];
    const newAvailable = [...availableOptions];

    // If dropping from another blank
    if (sourceIndex !== '') {
      const sIdx = parseInt(sourceIndex);
      const temp = newBlanks[targetIndex];
      newBlanks[targetIndex] = option;
      newBlanks[sIdx] = temp;
    } else {
      // Dropping from available options
      if (newBlanks[targetIndex] !== '') {
        newAvailable.push(newBlanks[targetIndex]);
      }
      newBlanks[targetIndex] = option;
      const optionIndex = newAvailable.indexOf(option);
      if (optionIndex > -1) {
        newAvailable.splice(optionIndex, 1);
      }
    }

    setBlanks(newBlanks);
    setAvailableOptions(newAvailable);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleRemoveBlank = (index: number) => {
    if (isSubmitted || blanks[index] === '') return;
    const option = blanks[index];
    const newBlanks = [...blanks];
    newBlanks[index] = '';
    setBlanks(newBlanks);
    setAvailableOptions([...availableOptions, option]);
  };

  const handleSubmit = () => {
    if (blanks.includes('')) return;
    const correct = blanks.every((val, idx) => val === correctAnswers[idx]);
    setIsCorrect(correct);
    setIsSubmitted(true);
    onComplete(correct);

    if (!correct) {
      setTimeout(() => {
        setIsSubmitted(false);
        setIsCorrect(false);
        setBlanks(Array(correctAnswers.length).fill(''));
        setAvailableOptions(options);
      }, 1500);
    }
  };

  const renderCode = () => {
    const parts = codeTemplate.split('___');
    return (
      <div className="font-mono text-sm leading-loose text-gray-300">
        {parts.map((part, idx) => (
          <span key={idx}>
            {part}
            {idx < parts.length - 1 && (
              <span
                onDrop={(e) => handleDrop(e, idx)}
                onDragOver={handleDragOver}
                onClick={() => handleRemoveBlank(idx)}
                draggable={blanks[idx] !== '' && !isSubmitted}
                onDragStart={(e) => handleDragStart(e, blanks[idx], idx)}
                className={`inline-block min-w-[80px] h-8 mx-2 px-3 rounded text-center align-middle cursor-pointer transition-colors ${
                  blanks[idx] === ''
                    ? 'bg-gray-800 border-2 border-dashed border-gray-600'
                    : isSubmitted
                    ? blanks[idx] === correctAnswers[idx]
                      ? 'bg-emerald-900/50 border-2 border-emerald-500 text-emerald-400'
                      : 'bg-red-900/50 border-2 border-red-500 text-red-400'
                    : 'bg-indigo-900/50 border-2 border-indigo-500 text-indigo-300'
                }`}
              >
                {blanks[idx]}
              </span>
            )}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <h3 className="text-lg font-bold text-white mb-4">Kéo thả code vào chỗ trống</h3>
      
      <div className="bg-gray-950 p-6 rounded-xl border border-gray-800 mb-6 overflow-x-auto">
        {renderCode()}
      </div>

      {!isSubmitted && (
        <div className="mb-6">
          <h4 className="text-sm font-bold text-gray-400 mb-3">Các đoạn code:</h4>
          <div className="flex flex-wrap gap-3">
            {availableOptions.map((opt, idx) => (
              <motion.div
                key={idx}
                draggable
                onDragStart={(e: any) => handleDragStart(e, opt)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gray-800 border border-gray-700 text-gray-300 px-4 py-2 rounded-lg font-mono text-sm cursor-grab active:cursor-grabbing hover:border-indigo-500 hover:text-indigo-400"
              >
                {opt}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {isSubmitted && (
        <div className={`p-4 rounded-lg flex items-center gap-3 mb-6 ${isCorrect ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-500/30' : 'bg-red-900/30 text-red-400 border border-red-500/30'}`}>
          {isCorrect ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
          <span className="font-bold">{isCorrect ? 'Chính xác! Bạn đã hiểu bài.' : 'Chưa đúng rồi. Hãy xem lại logic nhé.'}</span>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={blanks.includes('') || isSubmitted}
        className="w-full py-3 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-indigo-600 hover:bg-indigo-500 text-white"
      >
        {isSubmitted ? 'Đã nộp' : 'Kiểm tra'}
      </button>
    </div>
  );
}
