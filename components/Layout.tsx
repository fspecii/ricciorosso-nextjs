'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react';
import { AIImage } from './AIImage';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (path: string) =>
    pathname === path
      ? "text-brand-red font-bold"
      : "text-gray-600 hover:text-brand-red font-medium";

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Bar - High conversion contact info */}
      <div className="bg-gray-900 text-gray-300 py-2.5 px-4 text-xs font-medium tracking-wide hidden md:block border-b border-gray-800">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone size={14} className="text-brand-red" /> 0758507617
            </span>
            <span className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} className="text-brand-red" /> ricciorosso.corciano@gmail.com
            </span>
          </div>
          <span className="flex items-center gap-2">
            <Clock size={14} className="text-brand-red" /> Lun-Ven 9:00-19:00 | Sab 9:00-13:00
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group" onClick={closeMenu}>
            <div className="w-12 h-12 md:w-14 md:h-14 relative overflow-hidden rounded-full border-2 border-brand-red bg-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <AIImage
                imageKey="ricciorosso-logo-v2-white"
                prompt="Minimalist logo design for 'RiccioRosso', a stylized red hedgehog symbol, medical care context, clean lines, professional vector style, isolated on white background, high quality graphic design"
                alt="RiccioRosso Logo"
                className="w-full h-full object-contain p-1"
                aspectRatio="aspect-square"
              />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-serif font-bold text-gray-900 leading-tight group-hover:text-brand-red transition-colors">
                RiccioRosso
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                Soc. Coop. Soc.
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className={`transition-colors duration-200 text-sm tracking-wide ${isActive('/')}`}>
              HOME
            </Link>
            <Link href="/servizi" className={`transition-colors duration-200 text-sm tracking-wide ${isActive('/servizi')}`}>
              I NOSTRI SERVIZI
            </Link>
            <Link href="/chi-siamo" className={`transition-colors duration-200 text-sm tracking-wide ${isActive('/chi-siamo')}`}>
              CHI SIAMO
            </Link>
            <a
              href="tel:0758507617"
              className="bg-brand-red hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Phone size={16} />
              CONTATTACI
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-800 p-2" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t absolute w-full left-0 shadow-2xl animate-fade-in flex flex-col p-6 space-y-6 h-screen">
            <Link href="/" className="block text-xl font-bold text-gray-800 border-b border-gray-100 pb-2" onClick={closeMenu}>
              Home
            </Link>
            <Link href="/servizi" className="block text-xl font-bold text-gray-800 border-b border-gray-100 pb-2" onClick={closeMenu}>
              I Nostri Servizi
            </Link>
            <Link href="/chi-siamo" className="block text-xl font-bold text-gray-800 border-b border-gray-100 pb-2" onClick={closeMenu}>
              Chi Siamo
            </Link>
            <a href="tel:0758507617" className="block w-full text-center bg-brand-red text-white py-4 rounded-xl font-bold text-lg shadow-lg">
              Chiama Ora
            </a>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6 text-white">RiccioRosso</h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed max-w-xs">
              Il vostro partner di fiducia per servizi di assistenza qualificati a domicilio e in struttura a Perugia e comuni limitrofi.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="bg-gray-800 hover:bg-brand-red p-3 rounded-full transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-brand-red p-3 rounded-full transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Contacts */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Contatti</h3>
            <ul className="space-y-4 text-gray-300 text-sm">
              <li className="flex items-start gap-4">
                <MapPin className="text-brand-red shrink-0 mt-1" size={18} />
                <span>Via Antonio Gramsci 121,<br />06073 Corciano PG, Italia</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-brand-red shrink-0" size={18} />
                <a href="tel:0758507617" className="hover:text-white transition-colors font-medium">
                  0758507617
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-brand-red shrink-0" size={18} />
                <a href="mailto:ricciorosso.corciano@gmail.com" className="hover:text-white transition-colors">
                  ricciorosso.corciano@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Orari di apertura</h3>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex justify-between border-b border-gray-800 pb-2">
                <span>Dal lunedì al venerdì</span>
                <span className="font-medium">9:00 - 19:00</span>
              </li>
              <li className="flex justify-between border-b border-gray-800 pb-2">
                <span>Sabato</span>
                <span className="font-medium">9:00 - 13:00</span>
              </li>
              <li className="flex justify-between text-brand-red font-bold">
                <span>Domenica</span>
                <span>Chiuso</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-600 flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 RiccioRosso Soc. Coop. Soc.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
