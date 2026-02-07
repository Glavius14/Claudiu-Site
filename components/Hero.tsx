
import React, { useState, useEffect, useRef } from 'react';
import { HERO_SLIDES } from '../constants';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-stone-900">
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
        >
          {/* Parallax Background Image - GPU accelerated */}
          <div
            className="absolute inset-0 z-0 scale-110"
            style={{
              transform: `translate3d(${mousePos.x * -0.5}px, ${mousePos.y * -0.5 + scrollY * 0.3}px, 0)`,
              willChange: index === currentSlide ? 'transform' : 'auto',
            }}
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img
              src={slide.url}
              alt={slide.title}
              className="w-full h-full object-cover"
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
