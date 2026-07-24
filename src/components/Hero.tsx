import React from 'react';
import { motion } from 'motion/react';
import { Utensils, ShoppingCart, Sparkles, Star, Flame, Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  const characters = [
    { emoji: '🥟', name: 'Empanadilla Sonriente', desc: '¡Crujiente y doradita!' },
    { emoji: '🧀', name: 'Dedito de Queso', desc: '¡Con tierno bigotito!' },
    { emoji: '🍌', name: 'Corviche con Ojitos', desc: '¡El mejor sabor costeño!' },
    { emoji: '🥖', name: 'Pancito Dulce', desc: '¡Horneado con amor!' }
  ];

  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FFF8E7] via-[#FFF3D6] to-[#FFF8E7] dark:from-[#1a1512] dark:via-[#261d18] dark:to-[#1a1512]">
      {/* Background Decorative Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#FFC107]/20 via-[#FF9800]/20 to-[#E53935]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -right-10 w-[400px] h-[400px] bg-[#4CAF50]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            {/* Top Pill Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-stone-800 border border-orange-300/60 dark:border-stone-700 text-[#E53935] dark:text-[#FF9800] text-xs sm:text-sm font-extrabold shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#FF9800] animate-spin" />
              <span>Restaurante Familiar de Bocadillos Artesanales</span>
            </motion.div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] leading-tight tracking-tight">
                Bocados Sabrosos
              </h1>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-fredoka text-[#FF9800] dark:text-[#FFC107] leading-snug">
                "Pequeños bocados, grandes sabores"
              </h2>
            </div>

            {/* Secondary Paragraph */}
            <p className="text-base sm:text-lg text-[#5D4037]/90 dark:text-stone-300 leading-relaxed max-w-2xl font-medium">
              Disfruta los mejores bocadillos dulces y salados elaborados con ingredientes frescos y el toque artesanal único para compartir momentos felices en familia.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#menu"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF9800] via-[#E53935] to-[#E53935] text-white font-extrabold text-lg shadow-xl shadow-orange-500/30 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Utensils className="w-5 h-5" />
                <span>Ver Menú</span>
              </a>

              <a
                href="#menu"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-white dark:bg-stone-800 text-[#5D4037] dark:text-white font-extrabold text-lg border-2 border-[#FF9800] shadow-md hover:bg-orange-50 dark:hover:bg-stone-700 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5 text-[#E53935]" />
                <span>Ordenar Ahora</span>
              </a>
            </div>

            {/* Character Features Pills */}
            <div className="pt-4 border-t border-orange-200/60 dark:border-stone-800 w-full">
              <p className="text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-[#E53935]" />
                Personajes favoritos de la casa:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {characters.map((char, i) => (
                  <motion.div
                    key={char.name}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-stone-800/80 border border-amber-200 dark:border-stone-700 flex items-center gap-2 shadow-xs"
                  >
                    <span className="text-2xl">{char.emoji}</span>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-[#5D4037] dark:text-stone-200 truncate">{char.name}</span>
                      <span className="text-[10px] text-stone-500 dark:text-stone-400 truncate">{char.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Mascot Artwork Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Main Mascot Banner Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-stone-800 bg-amber-100 dark:bg-stone-800 group">
              <img
                src="/src/assets/images/hero_mascots_3d_1784907314120.jpg"
                alt="Personajes 3D de Bocados Sabrosos"
                referrerPolicy="no-referrer"
                className="w-full h-[380px] sm:h-[460px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 bg-[#4CAF50] rounded-full w-fit mb-1 shadow">
                  <Heart className="w-3.5 h-3.5 fill-current" /> 100% Sabor Artesanal
                </span>
                <p className="font-fredoka text-xl font-bold">Empanadilla, Dedito, Corviche & Pancitos</p>
                <p className="text-xs text-stone-200">Ilustraciones amigables estilo 3D Pixar</p>
              </div>
            </div>

            {/* Floating Badge 1: 5 Star Rating */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 sm:-left-6 bg-white dark:bg-stone-800 p-3.5 rounded-2xl shadow-xl border border-amber-200 dark:border-stone-700 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-500 flex items-center justify-center font-bold">
                <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs font-black text-[#E53935]">
                  <span>4.9 / 5.0</span>
                  <div className="flex text-amber-400">★★★★★</div>
                </div>
                <p className="text-[11px] font-bold text-stone-600 dark:text-stone-300">+15,000 Clientes Felices</p>
              </div>
            </motion.div>

            {/* Floating Badge 2: Fresh Baked Tag */}
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-5 -right-4 sm:-right-6 bg-gradient-to-r from-[#FFC107] to-[#FF9800] text-white p-3.5 rounded-2xl shadow-xl flex items-center gap-3 border-2 border-white"
            >
              <span className="text-3xl">🧀</span>
              <div>
                <p className="font-fredoka font-bold text-sm leading-tight">Queso 100% Derretido</p>
                <p className="text-[11px] opacity-90 font-semibold">¡Sabor crocante garantizado!</p>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
