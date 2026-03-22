import { motion } from 'motion/react';
import { Code2 } from 'lucide-react';
import { useEffect, useState } from 'react';

const LOADING_TIPS = [
  "C++ được phát triển bởi Bjarne Stroustrup tại Bell Labs.",
  "Dấu chấm phẩy (;) là bắt buộc sau mỗi câu lệnh trong C++.",
  "Hàm main() là điểm bắt đầu của mọi chương trình C++.",
  "Sử dụng 'endl' để xuống dòng và xóa bộ đệm (flush buffer).",
  "Biến 'int' dùng để lưu trữ số nguyên, 'double' dùng cho số thực.",
  "Mảng trong C++ luôn bắt đầu từ chỉ số 0.",
  "Đệ quy là khi một hàm tự gọi chính nó.",
  "Luôn giải phóng bộ nhớ động để tránh rò rỉ bộ nhớ.",
  "C++ là ngôn ngữ nền tảng của nhiều game engine nổi tiếng như Unreal Engine.",
  "Học C++ giúp bạn hiểu sâu hơn về cách máy tính hoạt động."
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % LOADING_TIPS.length);
    }, 2000);
    return () => clearInterval(tipInterval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return p + Math.floor(Math.random() * 10) + 2;
      });
    }, 150);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#0d1117] flex flex-col items-center justify-center z-50 px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center max-w-md w-full"
      >
        <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center mb-6 border border-gray-700 shadow-2xl shadow-emerald-500/20">
          <Code2 size={48} className="text-emerald-500" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">TheMaster Coding</h1>
        <p className="text-gray-400 mb-8">Chuẩn bị môi trường học tập...</p>

        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mb-8">
          <motion.div
            className="h-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'tween', ease: 'linear' }}
          />
        </div>

        <motion.div
          key={tipIndex}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 w-full text-center"
        >
          <p className="text-emerald-400 text-sm font-medium mb-2 uppercase tracking-wider">Mẹo nhỏ:</p>
          <p className="text-gray-300 italic">"{LOADING_TIPS[tipIndex]}"</p>
        </motion.div>

        <div className="mt-6 text-emerald-500 font-mono text-sm font-bold">
          {Math.min(progress, 100)}%
        </div>
      </motion.div>
    </div>
  );
}
