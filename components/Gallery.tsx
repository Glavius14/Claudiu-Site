
import React, { useState, useEffect } from 'react';
import { ALBUMS } from '../constants';

interface GalleryProps {
  onSelectAlbum: (albumId: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onSelectAlbum }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveTab((prev) => (prev + 1) % ALBUMS.length);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setActiveTab((prev) => (prev - 1 + ALBUMS.length) % ALBUMS.length);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const currentAlbum = ALBUMS[activeTab];

  return (
    <section id="portfolio" className="relative py-32 md:py-48 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header Section */}
        <div className="mb-20 reveal reveal-up">
          <span className="text-stone-700 uppercase tracking-[0.8em] text-[10px] mb-4 block font-black">Curated Series</span>
          <h2 className="text-5xl md:text-7xl serif text-white italic">The Portfolio</h2>
        </div>

        {/* Cinematic Slider */}
        <div className="relative flex flex-col lg:flex-row items-center gap-16 lg:gap-32">

          {/* Polaroid Frame (Slider Main) */}
          <div className="w-full lg:w-1/2 relative flex justify-center perspective-[2000px]">
            <div
              key={currentAlbum.id}
              onClick={() => onSelectAlbum(currentAlbum.id)}
              className={`group tilt-card cursor-pointer bg-white p-4 pb-16 shadow-[0_50px_100px_rgba(0,0,0,0.6)] w-full max-w-[420px] transition-all duration-700 relative ${isTransitioning ? 'opacity-0 scale-95 translate-y-10' : 'opacity-100 scale-100 translate-y-0'}`}
            >
              <div className="aspect-square bg-stone-100 overflow-hidden mb-8">
                <img
                  src={currentAlbum.coverUrl}
                  alt={currentAlbum.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-[2s]"
                />
              </div>
              <div className="px-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-stone-300 text-[8px] mono tracking-[0.3em] uppercase">SERIES_0{activeTab + 1}</span>
                  <span className="text-stone-300 text-[8px] mono tracking-[0.3em] uppercase">{currentAlbum.date}</span>
                </div>
                <h3 className="text-stone-900 serif text-3xl font-light">{currentAlbum.title}</h3>
              </div>

              {/* Floating "View" hint - Fixed to appear on parent hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-stone-950/20 z-20 pointer-events-none">
                <span className="bg-white text-stone-950 px-6 py-3 text-[10px] uppercase tracking-[0.4em] font-black transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Open Series</span>
              </div>
            </div>
          </div>

          {/* Description & Navigation (Hero-like Typography) */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className={`transition-all duration-700 delay-100 ${isTransitioning ? 'opacity-0 -translate-x-10' : 'opacity-100 translate-x-0'}`}>
              <h4 className="text-white/20 text-8xl md:text-9xl serif absolute -top-12 -left-8 pointer-events-none select-none">0{activeTab + 1}</h4>
              <div className="relative z-10">
                <h3 className="text-4xl md:text-6xl serif text-white mb-8 leading-tight">
                  {currentAlbum.title.split(' ')[0]} <br />
                  <span className="italic text-stone-500">{currentAlbum.title.split(' ').slice(1).join(' ')}</span>
                </h3>
                <p className="text-stone-500 text-lg leading-relaxed max-w-md mb-12 italic">
                  "{currentAlbum.description}"
                </p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center space-x-16">
              <button
                onClick={prevSlide}
                className="group flex items-center space-x-4 text-stone-700 hover:text-white transition-colors"
              >
                <div className="w-12 h-px bg-current group-hover:w-16 transition-all" />
                <span className="text-[10px] uppercase tracking-[0.4em] font-black">Prev</span>
              </button>
              <button
                onClick={nextSlide}
                className="group flex items-center space-x-4 text-stone-700 hover:text-white transition-colors"
              >
                <span className="text-[10px] uppercase tracking-[0.4em] font-black">Next</span>
                <div className="w-12 h-px bg-current group-hover:w-16 transition-all" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-2/3 bg-stone-900/20 blur-[120px] rounded-full -z-0" />
    </section>
  );
};

export default Gallery;
