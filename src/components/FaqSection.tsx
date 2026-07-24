import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_ITEMS } from '../data/menu';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#FFF8E7] dark:bg-[#1a1512] transition-colors relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4 text-[#FF9800]" /> Dudas Comunes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-3">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm sm:text-base text-[#5D4037]/80 dark:text-stone-300 font-medium">
            Respuesta a las consultas más habituales sobre nuestros pedidos, horneado y envíos.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-white dark:bg-stone-800 rounded-2xl border-2 border-amber-200/80 dark:border-stone-700 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-4 text-left font-fredoka font-bold text-base sm:text-lg text-[#5D4037] dark:text-white flex items-center justify-between gap-4 hover:text-[#E53935] transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FF9800] transform transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-5 pt-0 text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium leading-relaxed border-t border-amber-100 dark:border-stone-700/60"
                    >
                      <p className="pt-3">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
