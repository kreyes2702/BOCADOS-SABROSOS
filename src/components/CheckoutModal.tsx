import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, OrderFormData } from '../types';
import { X, CheckCircle2, MessageSquare, CreditCard, Truck, Store, DollarSign, Send } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
}) => {
  const [formData, setFormData] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    deliveryMethod: 'domicilio',
    paymentMethod: 'efectivo',
    notes: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const deliveryFee = formData.deliveryMethod === 'domicilio' ? (subtotal > 15 ? 0 : 1.50) : 0;
  const total = subtotal + deliveryFee;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsConfirmed(true);
    }, 1500);
  };

  const handleSendWhatsApp = () => {
    const orderLines = cartItems
      .map((item) => `• ${item.quantity}x ${item.menuItem.name} ($${(item.menuItem.price * item.quantity).toFixed(2)})`)
      .join('\n');

    const text = `*¡NUEVO PEDIDO - BOCADOS SABROSOS!* 🥐✨\n\n` +
      `*Cliente:* ${formData.fullName}\n` +
      `*Teléfono:* ${formData.phone}\n` +
      `*Modalidad:* ${formData.deliveryMethod === 'domicilio' ? 'Entrega a Domicilio 🛵' : 'Retiro en Local 🏪'}\n` +
      `*Dirección:* ${formData.address || 'N/A'}\n` +
      `*Pago:* ${formData.paymentMethod.toUpperCase()}\n\n` +
      `*DETALLE DEL PEDIDO:*\n${orderLines}\n\n` +
      `*Subtotal:* $${subtotal.toFixed(2)}\n` +
      `*Envío:* $${deliveryFee.toFixed(2)}\n` +
      `*TOTAL:* *$${total.toFixed(2)}*\n\n` +
      `*Notas:* ${formData.notes || 'Sin notas especiales'}\n\n` +
      `¡Muchas gracias por su atención!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/593987654321?text=${encodedText}`, '_blank');
    
    onClearCart();
    setIsConfirmed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#FFF8E7] dark:bg-[#1a1512] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border-2 border-orange-200 dark:border-stone-700 relative my-8"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-[#FFC107] via-[#FF9800] to-[#E53935] text-white flex items-center justify-between">
              <div>
                <h3 className="font-fredoka text-2xl font-bold">Finalizar Pedido</h3>
                <p className="text-xs opacity-90">Completa tus datos para enviarnos la orden</p>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              {isConfirmed ? (
                /* Order Confirmed Screen */
                <div className="text-center space-y-4 py-4">
                  <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/60 rounded-full flex items-center justify-center text-[#4CAF50] mx-auto animate-bounce">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <h4 className="font-fredoka text-2xl font-bold text-[#E53935] dark:text-[#FF9800]">
                    ¡Pedido Registrado con Éxito!
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 font-medium max-w-md mx-auto">
                    Tu orden por un total de <span className="font-bold text-[#E53935]">${total.toFixed(2)}</span> ha sido procesada correctamente en nuestro sistema.
                  </p>

                  <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-300 text-left text-xs space-y-2">
                    <p className="font-bold text-emerald-800 dark:text-emerald-300">📲 Siguiente paso recomendado:</p>
                    <p className="text-stone-600 dark:text-stone-300">
                      Haz clic en el botón de abajo para enviar el resumen directo a nuestro WhatsApp y confirmar la preparación de tus bocadillos calientitos al instante.
                    </p>
                  </div>

                  <button
                    onClick={handleSendWhatsApp}
                    className="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#1ebd59] text-white font-extrabold text-base shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    <span>Confirmar por WhatsApp</span>
                  </button>
                </div>
              ) : (
                /* Form Screen */
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  
                  {/* Delivery Mode Toggle */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, deliveryMethod: 'domicilio' })}
                      className={`p-3 rounded-2xl border-2 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        formData.deliveryMethod === 'domicilio'
                          ? 'border-[#E53935] bg-red-50 dark:bg-stone-800 text-[#E53935] shadow-xs'
                          : 'border-amber-200 dark:border-stone-700 text-stone-500'
                      }`}
                    >
                      <Truck className="w-4 h-4" />
                      <span>Domicilio (+ $1.50)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, deliveryMethod: 'retiro' })}
                      className={`p-3 rounded-2xl border-2 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                        formData.deliveryMethod === 'retiro'
                          ? 'border-[#E53935] bg-red-50 dark:bg-stone-800 text-[#E53935] shadow-xs'
                          : 'border-amber-200 dark:border-stone-700 text-stone-500'
                      }`}
                    >
                      <Store className="w-4 h-4" />
                      <span>Retiro en Local</span>
                    </button>
                  </div>

                  {/* Customer Inputs */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-[#5D4037] dark:text-stone-300 uppercase mb-1">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Ej: Carlos Ramírez"
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#5D4037] dark:text-stone-300 uppercase mb-1">
                          Teléfono / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="0987654321"
                          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#5D4037] dark:text-stone-300 uppercase mb-1">
                          Correo Electrónico
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="carlos@gmail.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                        />
                      </div>
                    </div>

                    {formData.deliveryMethod === 'domicilio' && (
                      <div>
                        <label className="block text-xs font-bold text-[#5D4037] dark:text-stone-300 uppercase mb-1">
                          Dirección de Entrega *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          placeholder="Calle principal, número de casa, referencia"
                          className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                        />
                      </div>
                    )}

                    {/* Payment Method */}
                    <div>
                      <label className="block text-xs font-bold text-[#5D4037] dark:text-stone-300 uppercase mb-1">
                        Forma de Pago *
                      </label>
                      <select
                        value={formData.paymentMethod}
                        onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                      >
                        <option value="efectivo">💵 Efectivo contra entrega</option>
                        <option value="transferencia">🏦 Transferencia bancaria previa</option>
                        <option value="tarjeta">💳 Tarjeta de Crédito / Débito (Pos Móvil)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#5D4037] dark:text-stone-300 uppercase mb-1">
                        Notas para la cocina
                      </label>
                      <input
                        type="text"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Ej: Servir ají aparte, llamar al llegar..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-amber-200 dark:border-stone-700 text-xs focus:outline-none focus:border-[#FF9800]"
                      />
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="p-4 bg-amber-100/60 dark:bg-stone-800 rounded-2xl text-xs space-y-1 font-semibold">
                    <div className="flex justify-between text-stone-600 dark:text-stone-300">
                      <span>Productos ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-stone-600 dark:text-stone-300">
                      <span>Envío</span>
                      <span>${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-fredoka text-base text-[#E53935] dark:text-[#FF9800] pt-1 border-t border-amber-200 dark:border-stone-700 font-bold">
                      <span>Total A Pagar</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF9800] via-[#E53935] to-[#E53935] text-white font-extrabold text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <span>Procesando simulación...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Confirmar & Realizar Pedido</span>
                      </>
                    )}
                  </button>

                </form>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
