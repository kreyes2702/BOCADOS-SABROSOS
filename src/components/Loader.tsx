import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, UtensilsCrossed } from 'lucide-react';

interface LoaderProps {
  onFinish?: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            if (onFinish) onFinish();
          }, 300);
          return 100;
        }
        return prev + 12;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF8E7] dark:bg-[#1f1713] text-[#5D4037] dark:text-[#FFF8E7] px-4"
        >
          {/* Animated 3D Mascot Circle */}
          <div className="relative mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="w-32 h-32 rounded-full border-4 border-dashed border-[#FF9800] dark:border-[#E53935] flex items-center justify-center opacity-40"
            />
            
            <motion.div
              animate={{ y: [-8, 8, -8], scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#FFC107] via-[#FF9800] to-[#E53935] shadow-xl flex flex-col items-center justify-center p-2 text-white border-2 border-white/60">
                <span className="text-4xl filter drop-shadow">🥐</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-2 -right-2 bg-[#4CAF50] text-white p-1.5 rounded-full shadow-md"
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
          </div>

          {/* Title & Slogan */}
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold font-fredoka text-[#E53935] dark:text-[#FF9800] tracking-wide mb-1 text-center"
          >
            Bocados Sabrosos
          </motion.h1>
          <p className="text-sm font-semibold text-[#FF9800] dark:text-[#FFC107] mb-6 tracking-wide text-center">
            "Pequeños bocados, grandes sabores"
          </p>

          {/* Progress Bar Container */}
          <div className="w-64 bg-amber-100 dark:bg-stone-800 rounded-full h-3 p-0.5 shadow-inner overflow-hidden border border-amber-200 dark:border-stone-700 mb-3">
            <motion.div
              className="h-full bg-gradient-to-r from-[#FFC107] via-[#FF9800] to-[#E53935] rounded-full shadow"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.2 }}
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-stone-500 dark:text-stone-400">
            <UtensilsCrossed className="w-3.5 h-3.5 animate-spin" />
            <span>Horneando la mejor experiencia... {progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
