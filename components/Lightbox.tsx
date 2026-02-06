
import React, { useEffect } from 'react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo | null;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ photo, onClose }) => {
  // Handle Escape key to close
  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] bg-stone-950/95 flex flex-col items-center justify-center p-4 md:p-12 animate-fadeIn"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-8 right-8 z-50 text-white/50 hover:text-white transition-colors p-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div
        className="relative w-full h-full flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="max-w-full max-h-full object-contain animate-zoomIn shadow-2xl"
        />
      </div>

      <div className="absolute bottom-12 left-0 w-full text-center text-white px-6">
        <span className="text-stone-400 uppercase tracking-widest text-[10px] mb-2 block">
          {photo.category}
        </span>
        <h3 className="text-2xl md:text-3xl serif font-light">{photo.title}</h3>
      </div>
    </div>
  );
};

export default Lightbox;
