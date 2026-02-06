

import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when navigating
  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);
    onNavigate(sectionId);
  };

  // Determine header styling - use scrolled style when menu is open for consistency
  const useScrolledStyle = isScrolled || isMenuOpen;

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 py-4 sm:py-6 px-4 sm:px-8 md:px-12 flex items-center justify-between ${useScrolledStyle ? 'bg-stone-50/90 backdrop-blur-xl shadow-lg py-3 sm:py-4' : 'bg-transparent text-white'}`}>
        <div
          className="flex items-center cursor-pointer group gap-0"
          onClick={() => handleNavClick('home')}
        >
          {/* Logo-ul tau salvat local ca logo.png - Inversat pe fundal negru (unscrolled) si normal pe fundal alb (scrolled) */}
          <img
            src="/logos/logo.png"
            alt="Still Moments Logo"
            className={`h-20 sm:h-24 md:h-28 w-auto transition-all duration-500 group-hover:scale-105 mt-2 sm:mt-4 ${!useScrolledStyle ? 'invert' : ''}`}
          />
          <div className="flex flex-col justify-center -ml-8 sm:-ml-10 md:-ml-12">
            <span className={`text-base sm:text-lg md:text-xl font-bold serif tracking-[0.15em] sm:tracking-[0.2em] transition-colors leading-none ${useScrolledStyle ? 'text-stone-900' : 'text-white'}`}>STILL MOMENTS</span>
            <span className={`text-[7px] sm:text-[8px] md:text-[9px] uppercase tracking-[0.3em] sm:tracking-[0.4em] font-medium opacity-70 mt-1 leading-none ${useScrolledStyle ? 'text-stone-600' : 'text-white'}`}>By Claudiu</span>
          </div>
        </div>

        <div className={`hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 ${useScrolledStyle ? 'text-stone-600' : 'text-white/70'}`}>
          <button onClick={() => handleNavClick('home')} className="hover:text-stone-400 transition-colors relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
          </button>
          <button onClick={() => handleNavClick('about')} className="hover:text-stone-400 transition-colors relative group">
            About
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
          </button>
          <button onClick={() => handleNavClick('portfolio')} className="hover:text-stone-400 transition-colors relative group">
            Portfolio
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
          </button>
          <button onClick={() => handleNavClick('contact')} className="hover:text-stone-400 transition-colors relative group">
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-current group-hover:w-full transition-all duration-500" />
          </button>
        </div>

        {/* Burger Button - Optimized for all phone sizes */}
        <button
          className={`md:hidden p-3 min-w-[48px] min-h-[48px] flex items-center justify-center transition-colors duration-300 z-[110] ${useScrolledStyle ? 'text-stone-900' : 'text-white'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 sm:h-8 sm:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[99] md:hidden transition-all duration-500 ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-stone-900/95 backdrop-blur-xl"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Content */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}>
          <div className="flex flex-col items-center space-y-6 sm:space-y-8">
            {['home', 'about', 'portfolio', 'contact'].map((item, index) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className="text-white text-xl sm:text-2xl uppercase tracking-[0.3em] sm:tracking-[0.4em] font-light hover:text-stone-400 transition-all duration-300 relative group py-2"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {item}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-px bg-white/50 group-hover:w-full transition-all duration-500" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

