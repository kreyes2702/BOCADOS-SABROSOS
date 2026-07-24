import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { ShoppingBag, X, Plus, Minus, Trash2, ArrowRight, Sparkles, MessageCircle } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  const subtotal = items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? (subtotal > 15 ? 0 : 1.50) : 0;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-[#FFF8E7] dark:bg-[#1a1512] shadow-2xl flex flex-col border-l-2 border-orange-200 dark:border-stone-800"
            >
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-[#FFC107] via-[#FF9800] to-[#E53935] text-white flex items-center justify-between shadow-md">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-6 h-6" />
                  <h2 className="font-fredoka text-xl font-bold">Tu Carrito Sabroso</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-16 text-stone-500 dark:text-stone-400 space-y-3">
                    <span className="text-6xl block">🥐</span>
                    <h3 className="font-fredoka text-xl font-bold text-[#5D4037] dark:text-stone-200">
                      Tu carrito está vacío
                    </h3>
                    <p className="text-xs max-w-xs mx-auto">
                      Agrega tus empanadillas, deditos de queso y bebidas favoritas para empezar el pedido.
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="p-4 rounded-2xl bg-white dark:bg-stone-800 border border-amber-200 dark:border-stone-700 shadow-xs flex gap-3 items-center"
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-fredoka text-sm font-bold text-[#5D4037] dark:text-white truncate">
                          {item.menuItem.name}
                        </h4>
                        <p className="text-xs font-black text-[#E53935] dark:text-[#FF9800]">
                          ${item.menuItem.price.toFixed(2)} c/u
                        </p>
                        {item.notes && (
                          <p className="text-[10px] text-stone-400 italic truncate">Note: {item.notes}</p>
                        )}

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => onUpdateQuantity(item.menuItem.id, -1)}
                            className="p-1 rounded-lg bg-amber-100 dark:bg-stone-700 text-stone-700 dark:text-stone-200 hover:bg-amber-200"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold w-5 text-center dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.menuItem.id, 1)}
                            className="p-1 rounded-lg bg-amber-100 dark:bg-stone-700 text-stone-700 dark:text-stone-200 hover:bg-amber-200"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.menuItem.id)}
                        className="p-2 text-stone-400 hover:text-[#E53935] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer Calculation & Checkout */}
              {items.length > 0 && (
                <div className="p-6 bg-white dark:bg-stone-800 border-t border-amber-200 dark:border-stone-700 space-y-3">
                  <div className="space-y-1.5 text-xs text-stone-600 dark:text-stone-300 font-medium">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Envío a domicilio</span>
                      <span>{deliveryFee === 0 ? '¡GRATIS!' : `$${deliveryFee.toFixed(2)}`}</span>
                    </div>
                    {deliveryFee === 0 && (
                      <p className="text-[10px] text-[#4CAF50] font-bold">🎉 ¡Envío gratis aplicado en compras mayores a $15!</p>
                    )}
                    <div className="flex justify-between font-fredoka text-lg font-bold text-[#E53935] dark:text-[#FF9800] pt-2 border-t border-amber-100 dark:border-stone-700">
                      <span>Total estimado</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onOpenCheckout();
                    }}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF9800] via-[#E53935] to-[#E53935] text-white font-extrabold text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceder al Pago</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
