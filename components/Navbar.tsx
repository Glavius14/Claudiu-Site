

import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 py-6 px-8 md:px-12 flex items-center justify-between ${isScrolled ? 'bg-stone-50/90 backdrop-blur-xl shadow-lg py-4' : 'bg-transparent text-white'}`}>
      <div
        className="flex items-center cursor-pointer group gap-0"
        onClick={() => onNavigate('home')}
      >
        {/* Logo-ul tau salvat local ca logo.png - Inversat pe fundal negru (unscrolled) si normal pe fundal alb (scrolled) */}
        <img
          src="/logos/logo.png"
          alt="Still Moments Logo"
          className={`h-28 w-auto transition-all duration-500 group-hover:scale-105 mt-4 ${!isScrolled ? 'invert' : ''}`}
        />
        <div className="flex flex-col justify-center -ml-12">
          <span className={`text-xl font-bold serif tracking-[0.2em] transition-colors leading-none ${isScrolled ? 'text-stone-900' : 'text-white'}`}>STILL MOMENTS</span>
          <span className={`text-[9px] uppercase tracking-[0.4em] font-medium opacity-70 mt-1 leading-none ${isScrolled ? 'text-stone-600' : 'text-white'}`}>By Claudiu</span>
        </div>
      </div>

      <div className={`hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 ${isScrolled ? 'text-stone-600' : 'text-white/70'}`}>
        <button onClick={() => onNavigate('home')} className="hover:text-stone-400 transition-colors relative group">
          Home
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
        </button>
        <button onClick={() => onNavigate('about')} className="hover:text-stone-400 transition-colors relative group">
          About
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
        </button>
        <button onClick={() => onNavigate('portfolio')} className="hover:text-stone-400 transition-colors relative group">
          Portfolio
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
        </button>
        <button onClick={() => onNavigate('contact')} className="hover:text-stone-400 transition-colors relative group">
          Contact
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
        </button>
      </div>

      <button className={`md:hidden p-2 transition-colors duration-300 ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
        </svg>
      </button>
    </nav>
  );
};

export default Navbar;
