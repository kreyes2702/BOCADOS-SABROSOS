import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Consulta General',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'Consulta General', message: '' });
    }, 4000);
  };

  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-[#FFF8E7] via-orange-100/30 to-[#FFF8E7] dark:from-[#1a1512] dark:via-[#261d18] dark:to-[#1a1512] transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-stone-800 text-[#E53935] dark:text-[#FF9800] text-xs font-black uppercase tracking-wider mb-3">
            📍 Visítanos o Escríbenos
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-fredoka text-[#E53935] dark:text-[#FF9800] mb-4">
            Ponte en Contacto
          </h2>
          <p className="text-base sm:text-lg text-[#5D4037]/80 dark:text-stone-300 font-medium">
            ¿Tienes dudas, quieres cotizar un evento o hacer una reserva? ¡Estamos listos para atenderte!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Business Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Box */}
            <div className="bg-white dark:bg-stone-800 rounded-3xl p-8 border-2 border-orange-200 dark:border-stone-700 shadow-xl space-y-6">
              <h3 className="font-fredoka text-2xl font-bold text-[#E53935] dark:text-[#FF9800]">
                Bocados Sabrosos
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 dark:bg-stone-700 text-[#E53935] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase text-stone-400">Dirección Principal</h4>
                    <p className="text-sm font-bold text-[#5D4037] dark:text-stone-200">
                      Av. Los Sabores 456 y Calle las Delicias (Frente al Parque Central)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 dark:bg-stone-700 text-[#FF9800] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase text-stone-400">Teléfono & WhatsApp</h4>
                    <p className="text-sm font-bold text-[#5D4037] dark:text-stone-200">
                      +593 98 765 4321 / (02) 234-5678
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 dark:bg-stone-700 text-[#4CAF50] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase text-stone-400">Correo Electrónico</h4>
                    <p className="text-sm font-bold text-[#5D4037] dark:text-stone-200">
                      contacto@bocadossabrosos.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-amber-100 dark:bg-stone-700 text-[#E53935] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase text-stone-400">Horarios de Atención</h4>
                    <p className="text-sm font-bold text-[#5D4037] dark:text-stone-200">
                      Lunes a Domingo: 8:00 AM - 9:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Location Map Container */}
            <div className="bg-white dark:bg-stone-800 rounded-3xl overflow-hidden border-2 border-orange-200 dark:border-stone-700 shadow-xl h-64 relative group">
              <iframe
                title="Ubicación de Bocados Sabrosos"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.027092823616!2d-78.4851234!3d-0.1806532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a70f1a9b1a5%3A0x2a9d8d67252033c9!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1650000000000!5m2!1ses!2sec"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-120 opacity-90 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute top-3 left-3 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-black text-[#E53935] shadow flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Restaurante Bocados Sabrosos</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-stone-800 rounded-3xl p-8 sm:p-10 border-2 border-orange-200 dark:border-stone-700 shadow-2xl relative">
              <h3 className="font-fredoka text-2xl sm:text-3xl font-bold text-[#E53935] dark:text-[#FF9800] mb-2">
                Envíanos un Mensaje
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-300 mb-8 font-medium">
                Completa el formulario y nuestro equipo te responderá en minutos.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 text-emerald-800 dark:text-emerald-200 p-8 rounded-2xl text-center space-y-3"
                >
                  <CheckCircle2 className="w-12 h-12 text-[#4CAF50] mx-auto animate-bounce" />
                  <h4 className="font-fredoka text-2xl font-bold">¡Mensaje Enviado con Éxito!</h4>
                  <p className="text-xs sm:text-sm font-medium">
                    Gracias por comunicarte con Bocados Sabrosos. Te responderemos a la brevedad posible.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-extrabold text-[#5D4037] dark:text-stone-300 uppercase tracking-wider mb-2">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej: María Fernanda"
                        className="w-full px-4 py-3 rounded-2xl bg-amber-50 dark:bg-stone-900 border-2 border-amber-200/80 dark:border-stone-700 text-[#5D4037] dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-[#FF9800] text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-[#5D4037] dark:text-stone-300 uppercase tracking-wider mb-2">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Ej: maria@gmail.com"
                        className="w-full px-4 py-3 rounded-2xl bg-amber-50 dark:bg-stone-900 border-2 border-amber-200/80 dark:border-stone-700 text-[#5D4037] dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-[#FF9800] text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-extrabold text-[#5D4037] dark:text-stone-300 uppercase tracking-wider mb-2">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Ej: 0987654321"
                        className="w-full px-4 py-3 rounded-2xl bg-amber-50 dark:bg-stone-900 border-2 border-amber-200/80 dark:border-stone-700 text-[#5D4037] dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-[#FF9800] text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold text-[#5D4037] dark:text-stone-300 uppercase tracking-wider mb-2">
                        Asunto
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-amber-50 dark:bg-stone-900 border-2 border-amber-200/80 dark:border-stone-700 text-[#5D4037] dark:text-stone-100 focus:outline-none focus:border-[#FF9800] text-sm font-medium"
                      >
                        <option value="Consulta General">Consulta General</option>
                        <option value="Cotización de Evento">Cotización de Evento</option>
                        <option value="Sugerencia / Comentario">Sugerencia / Comentario</option>
                        <option value="Reserva de Mesa">Reserva de Mesa</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-[#5D4037] dark:text-stone-300 uppercase tracking-wider mb-2">
                      Mensaje *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Escribe tu mensaje aquí..."
                      className="w-full px-4 py-3 rounded-2xl bg-amber-50 dark:bg-stone-900 border-2 border-amber-200/80 dark:border-stone-700 text-[#5D4037] dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:border-[#FF9800] text-sm font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF9800] via-[#E53935] to-[#E53935] text-white font-extrabold text-base shadow-lg shadow-orange-500/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-5 h-5" />
                    <span>Enviar Mensaje</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
