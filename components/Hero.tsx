
import React, { useState, useEffect, useRef } from 'react';
import { HERO_SLIDES } from '../constants';
import { HERO_PLACEHOLDERS } from '../image-placeholders';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>(new Array(HERO_SLIDES.length).fill(false));
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>();

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isTouchDevice || isSmallScreen);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    // Mouse handler only for desktop
    let ticking = false;
    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        rafRef.current = requestAnimationFrame(() => {
          setMousePos({
            x: (e.clientX / window.innerWidth - 0.5) * 40,
            y: (e.clientY / window.innerHeight - 0.5) * 40
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    // Only add mouse listener on desktop
    if (!('ontouchstart' in window)) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleImageLoad = (index: number) => {
    setImagesLoaded(prev => {
      const next = [...prev];
      next[index] = true;
      return next;
    });
  };

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-stone-900">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          {/* Background Image - static on mobile, subtle parallax on desktop */}
          <div
            className="absolute inset-0 z-0"
            style={{
              transform: isMobile ? 'none' : `translate3d(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px, 0) scale(1.05)`,
              willChange: !isMobile && index === currentSlide ? 'transform' : 'auto',
            }}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />

            {/* Blur Placeholder */}
            <img
              src={HERO_PLACEHOLDERS[index] || HERO_PLACEHOLDERS[0]}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${imagesLoaded[index] ? 'opacity-0' : 'opacity-100'}`}
              style={{ filter: 'blur(30px)', transform: 'scale(1.2)' }}
            />

            {/* Full Resolution Image */}
            <img
              src={slide.url}
              alt={slide.title}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              onLoad={() => handleImageLoad(index)}
              className={`w-full h-full object-cover transition-opacity duration-700 ${imagesLoaded[index] ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>

          {/* Parallax Content Layers */}
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white px-6 text-center"
            style={{
              transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
              opacity: 1 - scrollY / 700
            }}
          >
            <div className="overflow-hidden">
              <h2 className="text-sm md:text-base uppercase tracking-[0.6em] mb-4 opacity-80 reveal reveal-mask is-revealed">
                {slide.subtitle}
              </h2>
            </div>
            <div className="overflow-hidden">
              <h1 className="text-6xl md:text-9xl serif font-light leading-none reveal reveal-mask is-revealed stagger-1">
                {slide.title}
              </h1>
            </div>
            <div
              className="mt-16 h-32 w-px bg-gradient-to-b from-white to-transparent animate-pulse"
              style={{ transform: `scaleY(${1 + scrollY * 0.002})` }}
            />
          </div>
        </div>
      ))}

      <div className="absolute bottom-12 left-0 w-full z-30 flex justify-center space-x-6">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-[2px] transition-all duration-700 ${index === currentSlide ? 'w-24 bg-white' : 'w-8 bg-white/20'}`}
          />
        ))}
      </div>

      {/* Decorative floating number */}
      <div className="absolute bottom-12 right-12 z-30 text-white/20 serif text-9xl hidden md:block select-none pointer-events-none">
        0{currentSlide + 1}
      </div>
    </section>
  );
};

export default Hero;
