
import React, { useEffect, useState, useRef } from 'react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo | null;
  allPhotos: Photo[];
  visualPhotoOrder?: string[];
  onClose: () => void;
  onNavigate: (photo: Photo) => void;
}

const Lightbox: React.FC<LightboxProps> = ({ photo, allPhotos, visualPhotoOrder, onClose, onNavigate }) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  // Use the real visual order from MasonryGallery DOM positions.
  // Fall back to sequential array order if not yet available.
  const orderedIds = (visualPhotoOrder && visualPhotoOrder.length > 0)
    ? visualPhotoOrder
    : allPhotos.map(p => p.id);

  const currentIndex = photo ? orderedIds.indexOf(photo.id) : -1;

  const goToPrev = () => {
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : orderedIds.length - 1;
    const prevPhoto = allPhotos.find(p => p.id === orderedIds[prevIndex]);
    if (prevPhoto) onNavigate(prevPhoto);
  };

  const goToNext = () => {
    const nextIndex = currentIndex < orderedIds.length - 1 ? currentIndex + 1 : 0;
    const nextPhoto = allPhotos.find(p => p.id === orderedIds[nextIndex]);
    if (nextPhoto) onNavigate(nextPhoto);
  };

  useEffect(() => {
    if (!photo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, currentIndex, orderedIds]);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) goToNext();
    if (distance < -minSwipeDistance) goToPrev();
  };

  if (!photo) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[1000] bg-stone-950/95 flex flex-col items-center justify-center p-4 md:p-12 animate-fadeIn"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Close button */}
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Close lightbox"
        className="absolute top-4 right-4 md:top-8 md:right-8 z-50 text-white/50 hover:text-white transition-colors p-3"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Previous arrow */}
      <button
        onClick={(e) => { e.stopPropagation(); goToPrev(); }}
        aria-label="Previous photo"
        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-50 text-white/40 hover:text-white transition-all p-3 md:p-4 hover:bg-white/10 rounded-full"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next arrow */}
      <button
        onClick={(e) => { e.stopPropagation(); goToNext(); }}
        aria-label="Next photo"
        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-50 text-white/40 hover:text-white transition-all p-3 md:p-4 hover:bg-white/10 rounded-full"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Photo counter */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs md:text-sm tracking-widest font-light">
        {currentIndex + 1} / {orderedIds.length}
      </div>

      {/* Main image */}
      <div
        className="relative w-full h-full flex items-center justify-center px-12 md:px-24"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="max-w-full max-h-full object-contain animate-zoomIn shadow-2xl"
          draggable={false}
        />
      </div>
    </div>
  );
};

export default Lightbox;
