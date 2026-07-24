import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Flame, Users, Smile, ShieldCheck, Zap } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      icon: Leaf,
      title: 'Ingredientes Frescos',
      description: 'Verduras, carnes y lácteos seleccionados minuciosamente cada mañana.',
      color: 'bg-emerald-500',
      lightBg: 'bg-emerald-50 dark:bg-emerald-950/30',
      border: 'border-emerald-200 dark:border-emerald-800',
    },
    {
      icon: Flame,
      title: 'Preparación Artesanal',
      description: 'Masas hechas en casa y fritura al instante para el mejor crocante.',
      color: 'bg-amber-500',
      lightBg: 'bg-amber-50 dark:bg-amber-950/30',
      border: 'border-amber-200 dark:border-amber-800',
    },
    {
      icon: Users,
      title: 'Ambiente Familiar',
      description: 'Un espacio acogedor e higiénico pensado para niños, jóvenes y adultos.',
      color: 'bg-orange-500',
      lightBg: 'bg-orange-50 dark:bg-orange-950/30',
      border: 'border-orange-200 dark:border-orange-800',
    },
    {
      icon: Smile,
      title: 'Excelente Atención',
      description: 'Personal amable dispuesto a brindarte la mejor sonrisa y servicio rápido.',
      color: 'bg-red-500',
      lightBg: 'bg-red-50 dark:bg-red-950/30',
      border: 'border-red-200 dark:border-red-800',
    },
    {
      icon: ShieldCheck,
      title: 'Calidad Garantizada',
      description: 'Strictos protocolos de higiene en cocina y empaques térmicos protegidos.',
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50 dark:bg-blue-950/30',
      border: 'border-blue-200 dark:border-blue-800',
    },
    {
      icon: Zap,
      title: 'Entrega Rápida',
      description: 'Tu pedido llega calientito y crocante directo a tu puerta en minutos.',
      color: 'bg-purple-500',
      lightBg: 'bg-purple-50 dark:bg-purple-950/30',
      border: 'border-purple-200 dark:border-purple-800',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FFF8E7] via-amber-100/50 to-[#FFF8E7] dark:from-[#1a1512] dark:via-[#231b16] dark:to-[#1a1512] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            ⭐ Ventajas de Elegirnos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            ¿Por qué elegir Bocados Sabrosos?
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            Nos esforzamos cada día por mantener los más altos estándares de frescura, sabor y servicio.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`p-6 sm:p-8 rounded-3xl ${reason.lightBg} border ${reason.border} shadow-lg transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl ${reason.color} text-white flex items-center justify-center shadow-lg mb-6 transform group-hover:rotate-6 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-fredoka text-xl font-bold text-[#5D4037] dark:text-white mb-2 group-hover:text-[#E53935] transition-colors">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5D4037]/80 dark:text-stone-300 leading-relaxed font-medium">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
