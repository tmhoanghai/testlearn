import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, ArrowRight, Lock } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [name, setName] = useState('');
  const { setUserName } = useGameStore();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName === 'TMkingreal') {
      if (!showPassword) {
        setShowPassword(true);
        return;
      }
      if (password !== 'hue795321') {
        setError('Mật khẩu không đúng!');
        return;
      }
    }
    
    if (trimmedName) {
      setUserName(trimmedName);
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-[#0d1117] flex items-center justify-center z-40 p-6">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl"
      >
        <div className="w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center mb-6 mx-auto border border-indigo-500/30">
          <User size={32} className="text-indigo-400" />
        </div>
        
        <h2 className="text-2xl font-bold text-white text-center mb-2">Chào mừng bạn!</h2>
        <p className="text-gray-400 text-center mb-8">Hãy cho chúng tôi biết tên của bạn để bắt đầu hành trình trở thành TheMaster.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Tên của bạn</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => { setName(e.target.value); if (e.target.value.trim() !== 'TMkingreal') { setShowPassword(false); setError(''); } }}
              placeholder="Nhập tên..."
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              autoFocus
              maxLength={20}
            />
          </div>

          {showPassword && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
              <label htmlFor="password" className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                <Lock size={16} /> Mật khẩu
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="Nhập mật khẩu..."
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                autoFocus
              />
              {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={!name.trim() || (showPassword && !password)}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {showPassword ? 'Đăng nhập' : 'Bắt đầu hành trình'} <ArrowRight size={20} />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
