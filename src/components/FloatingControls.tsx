import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowUp, X } from 'lucide-react';

export const FloatingControls: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* WhatsApp Tooltip Popover */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="pointer-events-auto bg-white dark:bg-stone-800 text-[#5D4037] dark:text-stone-100 p-3 rounded-2xl shadow-2xl border-2 border-[#4CAF50] max-w-xs flex items-start gap-2 text-xs relative"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 bg-stone-200 dark:bg-stone-700 rounded-full p-1 text-stone-600 hover:text-stone-900 dark:text-stone-300"
            >
              <X className="w-3 h-3" />
            </button>
            <span className="text-xl shrink-0">💬</span>
            <div>
              <p className="font-bold text-[#4CAF50]">¡Haz tu pedido directo!</p>
              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                Atención rápida por WhatsApp de 8am a 9:30pm.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3 pointer-events-auto">
        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              onClick={scrollToTop}
              aria-label="Volver arriba"
              className="p-3.5 rounded-2xl bg-white dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] border-2 border-orange-200 dark:border-stone-700 shadow-xl hover:bg-orange-50 dark:hover:bg-stone-700 hover:scale-110 active:scale-95 transition-all cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating WhatsApp Button */}
        <motion.a
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/593987654321?text=Hola%20Bocados%20Sabrosos!%20Me%20gustar%C3%ADa%20hacer%20un%20pedido%20%F0%9F%A4%A4"
          target="_blank"
          rel="noreferrer"
          aria-label="Pedir por WhatsApp"
          className="relative p-4 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center ring-4 ring-white/60 dark:ring-stone-900 cursor-pointer group"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-white"></span>
          </span>
        </motion.a>
      </div>

    </div>
  );
};
