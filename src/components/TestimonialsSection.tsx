import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/menu';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF8E7] via-orange-100/30 to-[#FFF8E7] dark:from-[#1a1512] dark:via-[#261d18] dark:to-[#1a1512] transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            <MessageSquare className="w-4 h-4 text-[#FF9800]" /> Opiniones de Clientes
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            Lo que dicen de Bocados Sabrosos
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            La sonrisa de nuestras familias es nuestra mayor satisfacción diaria.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="bg-white dark:bg-stone-800 rounded-3xl p-8 sm:p-12 border-2 border-orange-200 dark:border-stone-700 shadow-2xl relative"
            >
              <Quote className="absolute top-6 right-8 w-16 h-16 text-amber-200/60 dark:text-stone-700 pointer-events-none" />

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
                {/* Avatar */}
                <div className="relative shrink-0">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-[#FF9800] shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-[#4CAF50] text-white p-1 rounded-full text-xs">
                    ✓
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center sm:text-left">
                  {/* Rating Stars */}
                  <div className="flex items-center justify-center sm:justify-start gap-1 mb-3">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-500" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-base sm:text-lg text-[#5D4037] dark:text-stone-200 font-medium italic leading-relaxed mb-6">
                    "{currentTestimonial.comment}"
                  </p>

                  {/* Customer Info */}
                  <div>
                    <h3 className="font-fredoka text-xl font-bold text-[#E53935] dark:text-[#FF9800]">
                      {currentTestimonial.name}
                    </h3>
                    <p className="text-xs font-bold text-stone-500 dark:text-stone-400">
                      {currentTestimonial.role} • <span className="text-[#FF9800]">Plato favorito: {currentTestimonial.favoriteDish}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-[#5D4037] dark:text-white hover:bg-orange-100 dark:hover:bg-stone-700 transition-all shadow-md cursor-pointer"
              aria-label="Anterior testimonio"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Slide Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-3 rounded-full transition-all cursor-pointer ${
                    currentIndex === i
                      ? 'w-8 bg-[#E53935]'
                      : 'w-3 bg-amber-200 dark:bg-stone-700 hover:bg-amber-400'
                  }`}
                  aria-label={`Ir al testimonio ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white dark:bg-stone-800 border border-orange-200 dark:border-stone-700 text-[#5D4037] dark:text-white hover:bg-orange-100 dark:hover:bg-stone-700 transition-all shadow-md cursor-pointer"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
