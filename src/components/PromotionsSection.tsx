import React from 'react';
import { motion } from 'motion/react';
import { PROMOTIONS } from '../data/menu';
import { MenuItem } from '../types';
import { Flame, Tag, CheckCircle2, ShoppingBag } from 'lucide-react';

interface PromotionsSectionProps {
  onAddToCart: (item: MenuItem, notes?: string) => void;
}

export const PromotionsSection: React.FC<PromotionsSectionProps> = ({ onAddToCart }) => {
  const handleAddCombo = (promo: typeof PROMOTIONS[0]) => {
    // Convert promo into a virtual combo MenuItem
    const comboMenuItem: MenuItem = {
      id: promo.id,
      name: promo.title,
      category: 'salados',
      description: promo.description,
      price: promo.discountPrice,
      image: promo.image,
      badge: promo.badge,
      rating: 5.0,
    };
    onAddToCart(comboMenuItem, `Combo Promocional: ${promo.itemsIncluded.join(', ')}`);
  };

  return (
    <section id="promociones" className="py-20 bg-gradient-to-b from-[#FFF8E7] via-orange-100/40 to-[#FFF8E7] dark:from-[#1a1512] dark:via-[#261d18] dark:to-[#1a1512] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-100 dark:bg-stone-800 text-[#E53935] text-xs font-black uppercase tracking-wider mb-3">
            <Flame className="w-4 h-4 fill-current text-[#E53935]" /> Combos & Descuentos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            Promociones Especiales
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            ¡Aprovecha nuestros combos diseñados para que comas más y pagues menos!
          </p>
        </div>

        {/* Promo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROMOTIONS.map((promo, idx) => (
            <motion.div
              key={promo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-stone-800 rounded-3xl overflow-hidden border-2 border-orange-200 dark:border-stone-700 shadow-xl flex flex-col justify-between group relative"
            >
              {/* Offer Ribbon Banner */}
              <div className="absolute top-4 -right-12 bg-gradient-to-r from-[#E53935] to-[#FF9800] text-white text-[11px] font-extrabold py-1 px-12 rotate-45 shadow-lg z-10 border-b border-white/20">
                {promo.discountPercent}% OFF
              </div>

              <div>
                {/* Image Banner */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-stone-900 w-fit mb-1 shadow">
                      {promo.badge}
                    </span>
                    <h3 className="font-fredoka text-xl font-bold">{promo.title}</h3>
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium leading-relaxed">
                    {promo.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-orange-100 dark:border-stone-700">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#E53935]">
                      Incluye en esta promo:
                    </span>
                    {promo.itemsIncluded.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs font-bold text-[#5D4037] dark:text-stone-200">
                        <CheckCircle2 className="w-4 h-4 text-[#4CAF50] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 flex items-center justify-between border-t border-orange-100/60 dark:border-stone-700/60">
                <div>
                  <span className="text-xs line-through text-stone-400 font-bold block">
                    Antes: ${promo.originalPrice.toFixed(2)}
                  </span>
                  <span className="font-fredoka text-2xl font-extrabold text-[#E53935] dark:text-[#FF9800]">
                    ${promo.discountPrice.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => handleAddCombo(promo)}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#FF9800] to-[#E53935] text-white font-bold text-xs shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Aprovechar Combo</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
