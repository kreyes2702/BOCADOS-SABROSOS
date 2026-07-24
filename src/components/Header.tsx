import React, { useState, useEffect } from 'react';
import { ShoppingBag, Sun, Moon, Menu as MenuIcon, X, PhoneCall, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cartItemCount: number;
  onOpenCart: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartItemCount,
  onOpenCart,
  darkMode,
  onToggleDarkMode,
  activeSection,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Menú', href: '#menu' },
    { name: 'Promociones', href: '#promociones' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF8E7]/90 dark:bg-[#1a1512]/90 backdrop-blur-md shadow-md py-2.5 border-b border-[#FF9800]/20 dark:border-stone-800'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#inicio');
          }}
          className="flex items-center gap-3 group"
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FFC107] via-[#FF9800] to-[#E53935] flex items-center justify-center text-white shadow-lg shadow-orange-500/20 ring-2 ring-white/80 dark:ring-stone-800"
          >
            <span className="text-2xl filter drop-shadow-sm">🥐</span>
          </motion.div>
          <div className="flex flex-col">
            <span className="font-fredoka text-2xl font-bold tracking-tight text-[#E53935] dark:text-[#FF9800] leading-none group-hover:text-[#FF9800] transition-colors">
              Bocados Sabrosos
            </span>
            <span className="text-[11px] font-bold text-[#5D4037] dark:text-[#FFF8E7]/80 tracking-wider">
              Pequeños bocados, grandes sabores
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/60 dark:bg-stone-900/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-orange-200/50 dark:border-stone-800 shadow-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3.5 py-1.5 rounded-full text-sm font-bold transition-all duration-200 relative ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#FF9800] to-[#E53935] shadow-md shadow-orange-500/20'
                    : 'text-[#5D4037] dark:text-stone-200 hover:text-[#E53935] dark:hover:text-[#FF9800] hover:bg-orange-100/50 dark:hover:bg-stone-800/50'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action Icons & Pedir Ahora CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            aria-label="Cambiar tema"
            className="p-2.5 rounded-full bg-amber-100/80 dark:bg-stone-800 text-[#5D4037] dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-stone-700 transition-all shadow-sm border border-amber-200/60 dark:border-stone-700 cursor-pointer"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            aria-label="Abrir Carrito"
            className="relative p-2.5 rounded-full bg-amber-100/80 dark:bg-stone-800 text-[#5D4037] dark:text-stone-200 hover:bg-amber-200 dark:hover:bg-stone-700 transition-all shadow-sm border border-amber-200/60 dark:border-stone-700 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-[#E53935] dark:text-[#FF9800]" />
            {cartItemCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-[#E53935] text-white text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-stone-900 shadow"
              >
                {cartItemCount}
              </motion.span>
            )}
          </button>

          {/* Pedir Ahora Primary CTA */}
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#menu');
            }}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFC107] via-[#FF9800] to-[#E53935] text-white font-bold text-sm shadow-lg shadow-orange-500/25 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span>Pedir Ahora</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-2xl bg-amber-100/80 dark:bg-stone-800 text-[#5D4037] dark:text-stone-200 cursor-pointer border border-amber-200/60 dark:border-stone-700"
            aria-label="Menú Móvil"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FFF8E7]/95 dark:bg-[#1a1512]/95 backdrop-blur-lg border-b border-orange-200 dark:border-stone-800 overflow-hidden shadow-2xl"
          >
            <div className="px-6 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block px-4 py-3 rounded-2xl text-base font-bold text-[#5D4037] dark:text-stone-200 hover:bg-orange-100/70 dark:hover:bg-stone-800 hover:text-[#E53935] transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-amber-200/60 dark:border-stone-800">
                <a
                  href="#menu"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick('#menu');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF9800] to-[#E53935] text-white font-bold text-base shadow-lg shadow-orange-500/30"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Pedir Ahora</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
