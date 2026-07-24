import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem, ProductCategory } from '../types';
import { MENU_ITEMS } from '../data/menu';
import { Search, Plus, Check, Star, Clock, Info, X, Sparkles, Filter } from 'lucide-react';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem, notes?: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const [customNote, setCustomNote] = useState('');

  const categories: { id: ProductCategory; label: string; icon: string }[] = [
    { id: 'todos', label: 'Todos los Bocadillos', icon: '🍽️' },
    { id: 'salados', label: 'Bocadillos Salados', icon: '🥟' },
    { id: 'dulces', label: 'Bocadillos Dulces', icon: '🍯' },
    { id: 'bebidas', label: 'Bebidas & Cafés', icon: '🥤' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (item: MenuItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onAddToCart(item, customNote);
    setAddedItemId(item.id);
    setTimeout(() => setAddedItemId(null), 1200);
    if (selectedItem) {
      setSelectedItem(null);
      setCustomNote('');
    }
  };

  return (
    <section id="menu" className="py-20 bg-[#FFF8E7] dark:bg-[#1a1512] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-[#FF9800]" /> Menú Variado & Fresco
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            Nuestros Bocados Sabrosos
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            Preparados al instante con masa crujiente, rellenos generosos e ingredientes seleccionados.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar empanadillas, deditos, jugos..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-stone-800 border-2 border-amber-200 dark:border-stone-700 text-[#5D4037] dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-[#FF9800] text-sm shadow-sm font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-[#FF9800] to-[#E53935] text-white shadow-lg shadow-orange-500/25 scale-105'
                    : 'bg-white/80 dark:bg-stone-800/80 text-[#5D4037] dark:text-stone-300 hover:bg-orange-100 dark:hover:bg-stone-700 border border-amber-200/80 dark:border-stone-700'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white/60 dark:bg-stone-800/60 rounded-3xl border border-dashed border-amber-300 dark:border-stone-700">
            <span className="text-5xl mb-3 block">🔎</span>
            <h3 className="font-fredoka text-xl font-bold text-[#5D4037] dark:text-stone-200">No encontramos resultados</h3>
            <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">Intenta buscar con otra palabra o selecciona otra categoría.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('todos');
              }}
              className="mt-4 px-6 py-2 rounded-xl bg-[#FF9800] text-white text-xs font-bold shadow hover:bg-[#E53935] transition-colors"
            >
              Ver Todo el Menú
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedItem(item)}
                className="bg-white dark:bg-stone-800 rounded-3xl overflow-hidden border-2 border-amber-100 dark:border-stone-700 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group cursor-pointer relative"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-48 overflow-hidden bg-amber-50 dark:bg-stone-900">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Badge */}
                    {item.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-[#FFC107] to-[#FF9800] text-white shadow-md border border-white/40">
                        {item.badge}
                      </span>
                    )}

                    {/* Prep Time Tag */}
                    {item.prepTime && (
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-black/60 backdrop-blur-md text-white flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-400" />
                        {item.prepTime}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-extrabold uppercase tracking-wide text-[#FF9800]">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-1 text-xs font-black text-amber-500">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                        <span>{item.rating}</span>
                      </div>
                    </div>

                    <h3 className="font-fredoka text-lg font-bold text-[#5D4037] dark:text-white group-hover:text-[#E53935] transition-colors leading-snug line-clamp-2">
                      {item.name}
                    </h3>

                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-2 line-clamp-2 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Price & Add Button */}
                <div className="p-5 pt-0 flex items-center justify-between gap-3 border-t border-amber-100/60 dark:border-stone-700/60 mt-2">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-bold block">Precio</span>
                    <span className="font-fredoka text-2xl font-extrabold text-[#E53935] dark:text-[#FF9800]">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  <button
                    onClick={(e) => handleAdd(item, e)}
                    className={`px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
                      addedItemId === item.id
                        ? 'bg-[#4CAF50] text-white scale-105'
                        : 'bg-gradient-to-r from-[#FF9800] to-[#E53935] text-white hover:scale-105 active:scale-95'
                    }`}
                  >
                    {addedItemId === item.id ? (
                      <>
                        <Check className="w-4 h-4 animate-bounce" />
                        <span>¡Agregado!</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Agregar</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Detailed Item Modal */}
        <AnimatePresence>
          {selectedItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white dark:bg-stone-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-amber-200 dark:border-stone-700 relative"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header Image */}
                <div className="relative h-60">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                      {selectedItem.category}
                    </span>
                    <h3 className="font-fredoka text-2xl font-bold">{selectedItem.name}</h3>
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-4">
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-medium">
                    {selectedItem.description}
                  </p>

                  {/* Ingredients */}
                  {selectedItem.ingredients && (
                    <div>
                      <h4 className="text-xs font-extrabold uppercase text-stone-400 mb-2">Ingredientes Frescos:</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedItem.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-stone-700 text-stone-700 dark:text-stone-200 text-xs font-semibold"
                          >
                            ✓ {ing}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Note input */}
                  <div>
                    <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 mb-1">
                      Instrucciones especiales o notas:
                    </label>
                    <input
                      type="text"
                      value={customNote}
                      onChange={(e) => setCustomNote(e.target.value)}
                      placeholder="Ej: Extra salsa, bien doradito, poco dulce..."
                      className="w-full px-3 py-2 rounded-xl bg-amber-50 dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                    />
                  </div>

                  {/* Modal Action Bar */}
                  <div className="flex items-center justify-between pt-4 border-t border-amber-100 dark:border-stone-700">
                    <div>
                      <span className="text-xs text-stone-400 block font-bold">Total Producto</span>
                      <span className="font-fredoka text-2xl font-extrabold text-[#E53935] dark:text-[#FF9800]">
                        ${selectedItem.price.toFixed(2)}
                      </span>
                    </div>

                    <button
                      onClick={() => handleAdd(selectedItem)}
                      className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#FF9800] to-[#E53935] text-white font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                      <span>Agregar al Carrito</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
