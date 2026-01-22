'use client';

import React, { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';

export const StickyCallButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 80vh (past hero section)
      const scrollPosition = window.scrollY;
      setIsVisible(scrollPosition > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <a
      href="tel:+390758507617"
      className="fixed bottom-6 right-6 z-50 md:hidden flex items-center gap-3 bg-brand-red hover:bg-red-700 text-white px-6 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 animate-fade-in"
      aria-label="Chiama RiccioRosso"
    >
      <Phone size={24} className="animate-pulse" />
      <span className="font-bold text-lg">Chiama Ora</span>
    </a>
  );
};
