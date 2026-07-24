import React from 'react';
import { motion } from 'motion/react';
import { Users, Utensils, Award, Star } from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      icon: Users,
      value: '15,000+',
      label: 'Clientes Satisfechos',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: Utensils,
      value: '50,000+',
      label: 'Bocadillos Servidos',
      color: 'from-red-500 to-amber-500',
    },
    {
      icon: Award,
      value: '100%',
      label: 'Calidad Artesanal',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: Star,
      value: '4.9 / 5.0',
      label: 'Calificación Promedio',
      color: 'from-yellow-400 to-amber-500',
    },
  ];

  return (
    <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white/90 dark:bg-stone-800/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-200/80 dark:border-stone-700 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-3 rounded-2xl hover:bg-orange-50/50 dark:hover:bg-stone-700/50 transition-colors"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${stat.color} text-white flex items-center justify-center shadow-md mb-3`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className="font-fredoka text-2xl sm:text-3xl font-extrabold text-[#E53935] dark:text-[#FF9800]">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[#5D4037] dark:text-stone-300 mt-1">
                {stat.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
