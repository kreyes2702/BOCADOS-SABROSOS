import React from 'react';
import { motion } from 'motion/react';
import { Heart, Target, Compass, Sparkles, CheckCircle2 } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const values = [
    { title: 'Sabor Casero', desc: 'Recetas familiares elaboradas desde cero cada día.' },
    { title: 'Ingredientes Frescos', desc: 'Seleccionados diariamente de productores locales.' },
    { title: 'Ambiente Cálido', desc: 'Un espacio pensado para sonreír y disfrutar juntos.' },
    { title: 'Atención con Amor', desc: 'Cada cliente es tratado como parte de la familia.' },
  ];

  return (
    <section id="nosotros" className="py-20 bg-[#FFF8E7] dark:bg-[#1a1512] transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            <Heart className="w-4 h-4 fill-current" /> Nuestra Esencia
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            Sobre Bocados Sabrosos
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            Nacimos con un propósito simple y hermoso: unir a las familias alrededor de la mesa con la calidez de pequeños bocados llenos de gran sabor.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-stone-800">
              <img
                src="/src/assets/images/restaurant_family_1784907327105.jpg"
                alt="Restaurante Familiar Bocados Sabrosos"
                referrerPolicy="no-referrer"
                className="w-full h-[400px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8 text-white">
                <span className="text-amber-400 font-fredoka text-xl font-bold">Un Rincón Familiar</span>
                <p className="text-sm opacity-90">Donde cada bocado cuenta una historia de tradición y alegría.</p>
              </div>
            </div>

            {/* Overlapping Badge */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-3 p-4 bg-gradient-to-tr from-[#FF9800] to-[#E53935] text-white rounded-3xl shadow-xl border-4 border-white dark:border-stone-800">
              <span className="text-3xl">👨‍👩‍👧‍👦</span>
              <div>
                <p className="font-fredoka font-bold text-base">Tradición Familiar</p>
                <p className="text-xs opacity-90">Desde nuestra cocina a tu mesa</p>
              </div>
            </div>
          </motion.div>

          {/* Story & Tab Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="bg-white/80 dark:bg-stone-800/80 rounded-3xl p-6 sm:p-8 border border-amber-200/80 dark:border-stone-700 shadow-md">
              <h3 className="text-2xl font-bold font-fredoka text-[#FF9800] mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E53935]" /> Nuestra Historia
              </h3>
              <p className="text-[#5D4037] dark:text-stone-300 leading-relaxed text-sm sm:text-base">
                Bocados Sabrosos comenzó en la cocina de nuestro hogar, horneando pancitos y freir empanadillas para nuestros vecinos y amigos. La aceptación fue tan cálida que decidimos abrir las puertas de nuestro restaurante para ofrecer un refugio de sabor, risas y la mejor calidad artesanal.
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-amber-50 dark:bg-stone-800 border border-amber-200 dark:border-stone-700 shadow-xs">
                <div className="flex items-center gap-2.5 mb-2 text-[#E53935] dark:text-[#FF9800]">
                  <Target className="w-5 h-5" />
                  <h4 className="font-fredoka font-bold text-lg">Misión</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#5D4037]/90 dark:text-stone-300">
                  Brindar experiencias gastronómicas memorables a través de bocadillos auténticos, elaborados con pasión e ingredientes frescos.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-amber-50 dark:bg-stone-800 border border-amber-200 dark:border-stone-700 shadow-xs">
                <div className="flex items-center gap-2.5 mb-2 text-[#4CAF50]">
                  <Compass className="w-5 h-5" />
                  <h4 className="font-fredoka font-bold text-lg">Visión</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#5D4037]/90 dark:text-stone-300">
                  Ser el restaurante de bocadillos preferido por las familias, reconocido por nuestra calidad, calidez y personajes entrañables.
                </p>
              </div>
            </div>

            {/* Values Checklist */}
            <div className="space-y-3 pt-2">
              <h4 className="font-fredoka font-bold text-lg text-[#E53935] dark:text-[#FF9800]">Nuestros Valores Principales:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {values.map((val) => (
                  <div key={val.title} className="flex items-start gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-[#5D4037] dark:text-white">{val.title}: </span>
                      <span className="text-stone-600 dark:text-stone-300">{val.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
