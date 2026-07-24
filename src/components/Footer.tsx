import React from 'react';
import { Heart, Sparkles, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2d201a] text-stone-300 pt-16 pb-12 border-t-4 border-[#FF9800]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FFC107] via-[#FF9800] to-[#E53935] flex items-center justify-center text-white shadow-md">
                <span className="text-xl">🥐</span>
              </div>
              <div>
                <span className="font-fredoka text-2xl font-bold text-white block leading-none">
                  Bocados Sabrosos
                </span>
                <span className="text-[11px] text-[#FF9800] font-bold tracking-wide">
                  Pequeños bocados, grandes sabores
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Restaurante familiar dedicado a deleitar paladares con la mejor variedad de bocadillos dulces y salados artesanales hechos con amor.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#FF9800] text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <span className="font-bold text-sm">f</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#E53935] text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <span className="font-bold text-xs">IG</span>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-black text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <span className="font-bold text-xs">TT</span>
              </a>
              <a
                href="https://wa.me/593987654321"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#4CAF50] text-white flex items-center justify-center transition-colors shadow-sm"
              >
                <span className="font-bold text-xs">WA</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-fredoka text-base font-bold text-white uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="#inicio" className="hover:text-[#FF9800] transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="hover:text-[#FF9800] transition-colors">Nosotros</a></li>
              <li><a href="#menu" className="hover:text-[#FF9800] transition-colors">Menú de Bocadillos</a></li>
              <li><a href="#promociones" className="hover:text-[#FF9800] transition-colors">Promociones</a></li>
              <li><a href="#galeria" className="hover:text-[#FF9800] transition-colors">Galería de Fotos</a></li>
              <li><a href="#contacto" className="hover:text-[#FF9800] transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Specialities */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-fredoka text-base font-bold text-white uppercase tracking-wider">
              Favoritos de la Casa
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li className="flex items-center gap-1.5"><span className="text-[#FF9800]">•</span> Empanadillas de Carne & Pollo</li>
              <li className="flex items-center gap-1.5"><span className="text-[#FF9800]">•</span> Deditos de Queso Derretido</li>
              <li className="flex items-center gap-1.5"><span className="text-[#FF9800]">•</span> Corviches de Plátano & Pescado</li>
              <li className="flex items-center gap-1.5"><span className="text-[#FF9800]">•</span> Pancitos Dulces Glaseados</li>
              <li className="flex items-center gap-1.5"><span className="text-[#FF9800]">•</span> Jugos Naturales Licuados</li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-fredoka text-base font-bold text-white uppercase tracking-wider">
              Horario & Ubicación
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF9800] shrink-0 mt-0.5" />
                <span>Av. Los Sabores 456 y Calle las Delicias, Quito</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF9800] shrink-0" />
                <span>+593 98 765 4321</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF9800] shrink-0" />
                <span>contacto@bocadossabrosos.com</span>
              </p>
              <div className="pt-2">
                <span className="block font-bold text-white">Horarios:</span>
                <span>Lunes a Domingo: 8:00 AM - 9:30 PM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 font-medium">
          <p>© 2026 Bocados Sabrosos. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="#inicio" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <span>•</span>
            <a href="#inicio" className="hover:text-white transition-colors">Política de Privacidad</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
