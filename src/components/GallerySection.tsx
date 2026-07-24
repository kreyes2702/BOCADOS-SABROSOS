import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/menu';
import { GalleryItem } from '../types';
import { Image, X, ZoomIn, Camera } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('todos');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const filters = [
    { id: 'todos', label: 'Todas las Fotos' },
    { id: 'bocadillos', label: 'Bocadillos' },
    { id: 'ambiente', label: 'Restaurante' },
    { id: 'clientes', label: 'Clientes Felices' },
    { id: 'cocina', label: 'Cocina & Artesanía' },
  ];

  const filteredPhotos = GALLERY_ITEMS.filter(
    (item) => selectedFilter === 'todos' || item.category === selectedFilter
  );

  return (
    <section id="galeria" className="py-20 bg-[#FFF8E7] dark:bg-[#1a1512] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            <Camera className="w-4 h-4 text-[#FF9800]" /> Momentos & Sabores
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            Nuestra Galería de Fotos
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            Un recorrido visual por nuestros platos recién salidos de cocina y la alegría de nuestros comensales.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                selectedFilter === filter.id
                  ? 'bg-gradient-to-r from-[#FF9800] to-[#E53935] text-white shadow-md scale-105'
                  : 'bg-white/80 dark:bg-stone-800 text-[#5D4037] dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-700 border border-amber-200 dark:border-stone-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Masonry Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActivePhoto(item)}
              className="group relative rounded-3xl overflow-hidden shadow-lg border-2 border-amber-200/80 dark:border-stone-700 bg-amber-50 dark:bg-stone-800 cursor-pointer h-72"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                  <ZoomIn className="w-5 h-5" />
                </div>
                <span className="text-xs font-black text-amber-400 uppercase tracking-wider mb-1">
                  {item.category}
                </span>
                <h3 className="font-fredoka text-xl font-bold">{item.title}</h3>
                <p className="text-xs opacity-90 font-medium">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activePhoto && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative max-w-3xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl border border-stone-700 text-white"
              >
                <button
                  onClick={() => setActivePhoto(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <img
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-96 sm:h-[450px] object-cover"
                />

                <div className="p-6">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF9800]">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-fredoka text-2xl font-bold mt-1">{activePhoto.title}</h3>
                  <p className="text-sm text-stone-300 mt-2 font-medium">{activePhoto.caption}</p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
