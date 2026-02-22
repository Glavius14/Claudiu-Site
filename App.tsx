
import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MasonryGallery from './components/MasonryGallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Photo } from './types';
import { ALBUMS, ALL_PHOTOS } from './constants';

// Lazy load Lightbox - only loaded when user clicks a photo
const Lightbox = lazy(() => import('./components/Lightbox'));

const App: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [currentView, setCurrentView] = useState<{ type: 'home' | 'album' | 'archive', id?: string }>({ type: 'home' });
  const [visualPhotoOrder, setVisualPhotoOrder] = useState<string[]>([]);
  const [isNavigating, setIsNavigating] = useState(false);
  const cursorRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef<number>(null);

  useEffect(() => {
    const dot = document.getElementById('custom-cursor');
    const outline = document.getElementById('custom-cursor-outline');

    const updateCursor = () => {
      if (dot && outline) {
        dot.style.left = `${cursorRef.current.x}px`;
        dot.style.top = `${cursorRef.current.y}px`;
        outline.style.left = `${cursorRef.current.x}px`;
        outline.style.top = `${cursorRef.current.y}px`;
        outline.style.transform = `translate(-50%, -50%)`;
      }
      requestRef.current = requestAnimationFrame(updateCursor);
    };

    const onMouseMove = (e: MouseEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };

      // Disable tilt effect on mobile/touch devices
      const isMobile = window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window;
      if (isMobile) return;

      const tilts = document.querySelectorAll('.tilt-card');
      tilts.forEach(card => {
        const rect = card.getBoundingClientRect();
        // Use a safe padding margin to detect mouse presence without flickering at edges
        const margin = 50;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x > -margin && x < rect.width + margin && y > -margin && y < rect.height + margin) {
          const xc = rect.width / 2;
          const yc = rect.height / 2;
          const dx = x - xc;
          const dy = y - yc;

          // Smoother tilt limits to avoid extreme clipping
          const rx = Math.max(Math.min(-dy / 40, 10), -10);
          const ry = Math.max(Math.min(dx / 40, 10), -10);

          (card as HTMLElement).style.transform = `perspective(1500px) rotateY(${ry}deg) rotateX(${rx}deg) scale3d(1.02, 1.02, 1.02)`;
          (card as HTMLElement).style.zIndex = "50";
        } else {
          (card as HTMLElement).style.transform = `perspective(1500px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
          (card as HTMLElement).style.zIndex = "1";
        }
      });
    };

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .group, .cursor-pointer, .tilt-card')) {
        if (outline) {
          outline.style.width = '60px';
          outline.style.height = '60px';
          outline.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
        }
      } else {
        if (outline) {
          outline.style.width = '34px';
          outline.style.height = '34px';
          outline.style.backgroundColor = 'transparent';
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handlePointerOver);
    requestRef.current = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handlePointerOver);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-revealed');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentView]);

  const handlePhotoClick = (photo: Photo) => setSelectedPhoto(photo);

  const handleNavigate = (sectionId: string = 'home') => {
    // 1. Fade Out
    setIsNavigating(true);

    // 2. Wait for fade out to complete (500ms matches duration)
    setTimeout(() => {
      // 3. Switch View
      if (currentView.type !== 'home') {
        setCurrentView({ type: 'home' });
      }

      // 4. Scroll to Target (while hidden)
      // Small delay to let DOM render the new view
      setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'auto' }); // Instant jump while hidden
        } else {
          const element = document.getElementById(sectionId);
          if (element) element.scrollIntoView({ behavior: 'auto' }); // Instant jump while hidden
        }

        // 5. Fade In
        // Small delay to ensure scroll is registered
        setTimeout(() => {
          setIsNavigating(false);
        }, 100);
      }, 50);
    }, 500);
  };

  return (
    <div className="min-h-screen selection:bg-stone-500 selection:text-white">
      <Navbar onNavigate={handleNavigate} />
      <main className={`transition-opacity duration-500 ease-in-out ${isNavigating ? 'opacity-0' : 'opacity-100'}`}>
        {currentView.type === 'album' && (
          <AlbumDetail albumId={currentView.id!} onBack={() => handleNavigate('home')} onPhotoClick={handlePhotoClick} />
        )}
        {currentView.type === 'archive' && (
          <ArchiveView onBack={() => handleNavigate('home')} onPhotoClick={handlePhotoClick} />
        )}
        {currentView.type === 'home' && (
          <>
            <Hero />
            <About />
            <MasonryGallery photos={ALL_PHOTOS} onPhotoClick={handlePhotoClick} onVisualOrderChange={setVisualPhotoOrder} />
            <Contact />
          </>
        )}
      </main>
      <Footer />

      {/* Lazy-loaded Lightbox with Suspense */}
      <Suspense fallback={null}>
        {selectedPhoto && (
          <Lightbox
            photo={selectedPhoto}
            allPhotos={ALL_PHOTOS}
            visualPhotoOrder={visualPhotoOrder}
            onClose={() => setSelectedPhoto(null)}
            onNavigate={(photo) => setSelectedPhoto(photo)}
          />
        )}
      </Suspense>
    </div>
  );
};

interface AlbumDetailProps {
  albumId: string;
  onBack: () => void;
  onPhotoClick: (photo: Photo) => void;
}

const AlbumDetail: React.FC<AlbumDetailProps> = ({ albumId, onBack, onPhotoClick }) => {
  const album = ALBUMS.find(a => a.id === albumId);
  return (
    <div className="pt-52 pb-40 px-6 md:px-12 bg-[#0c0c0c] min-h-screen animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <button onClick={onBack} className="group flex items-center space-x-2 text-stone-700 hover:text-white transition-colors mb-16 uppercase tracking-widest text-[9px] font-black">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Exit Series</span>
        </button>
        <div className="mb-32 text-center max-w-2xl mx-auto">
          <h1 className="text-6xl md:text-8xl serif mb-10 text-white italic">{album?.title}</h1>
          <p className="text-stone-600 italic text-lg leading-relaxed">{album?.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          {album?.photos.map((photo, index) => (
            <div
              key={photo.id}
              className="group cursor-pointer bg-white p-4 pb-14 shadow-2xl tilt-card reveal reveal-up is-revealed"
              style={{ transitionDelay: `${index * 150}ms`, overflow: 'visible' }}
              onClick={() => onPhotoClick(photo)}
            >
              <img src={photo.url} alt={photo.title} className="w-full aspect-[4/5] object-cover" />
              <div className="mt-8 px-2 flex justify-between items-center">
                <span className="text-stone-900 serif text-xl">{photo.title}</span>
                <span className="text-stone-300 mono text-[8px]">{photo.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ArchiveViewProps {
  onBack: () => void;
  onPhotoClick: (photo: Photo) => void;
}

const ArchiveView: React.FC<ArchiveViewProps> = ({ onBack, onPhotoClick }) => {
  return (
    <div className="pt-52 pb-40 px-6 md:px-12 bg-[#0d0d0d] min-h-screen animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <button onClick={onBack} className="group flex items-center space-x-2 text-stone-700 hover:text-white transition-colors mb-20 uppercase tracking-widest text-[9px] font-black">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Exit Archive</span>
        </button>
        <div className="mb-32 text-center">
          <h1 className="text-7xl md:text-9xl serif text-white italic">The Vault</h1>
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-12">
          {ALBUMS.flatMap(a => a.photos).map((photo, index) => (
            <div
              key={index}
              className="mb-12 group cursor-pointer bg-white p-4 pb-10 shadow-xl tilt-card"
              onClick={() => onPhotoClick(photo)}
            >
              <img src={photo.url} alt={photo.title} className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-[1s]" />
              <div className="px-2 mt-6">
                <span className="text-stone-400 text-[7px] mono tracking-[0.3em] uppercase">{photo.category}</span>
                <h4 className="text-lg serif text-stone-900 mt-1">{photo.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
