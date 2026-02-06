
import React, { useEffect, useState, useRef, useMemo } from 'react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo | null;
  allPhotos: Photo[];
  onClose: () => void;
  onNavigate: (photo: Photo) => void;
}

const Lightbox: React.FC<LightboxProps> = ({ photo, allPhotos, onClose, onNavigate }) => {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [columnCount, setColumnCount] = useState(4);
  const containerRef = useRef<HTMLDivElement>(null);

  // Minimum swipe distance for navigation (in pixels)
  const minSwipeDistance = 50;

  // Detect column count based on window width (matches MasonryGallery breakpoints)
  useEffect(() => {
    const updateColumnCount = () => {
      const width = window.innerWidth;
      if (width >= 1280) setColumnCount(4);
      else if (width >= 768) setColumnCount(3);
      else setColumnCount(2);
    };

    updateColumnCount();
    window.addEventListener('resize', updateColumnCount);
    return () => window.removeEventListener('resize', updateColumnCount);
  }, []);

  // Compute visual order: convert CSS column order to horizontal row order
  // CSS columns fill top-to-bottom, left-to-right by column
  // We want navigation to go left-to-right, top-to-bottom by row
  const visualOrder = useMemo(() => {
    const total = allPhotos.length;
    const cols = columnCount;
    const baseItemsPerCol = Math.floor(total / cols);
    const extraItems = total % cols;

    // Calculate items per column (first 'extraItems' columns have one more item)
    const itemsPerColumn: number[] = [];
    for (let c = 0; c < cols; c++) {
      itemsPerColumn.push(baseItemsPerCol + (c < extraItems ? 1 : 0));
    }

    // Build mapping: column index -> array of photo indices in that column
    const columnPhotoIndices: number[][] = [];
    let photoIdx = 0;
    for (let c = 0; c < cols; c++) {
      columnPhotoIndices[c] = [];
      for (let r = 0; r < itemsPerColumn[c]; r++) {
        columnPhotoIndices[c].push(photoIdx++);
      }
    }

    // Build visual order (row by row, left to right)
    const maxRows = Math.max(...itemsPerColumn);
    const order: number[] = [];
    for (let row = 0; row < maxRows; row++) {
      for (let col = 0; col < cols; col++) {
        if (row < columnPhotoIndices[col].length) {
          order.push(columnPhotoIndices[col][row]);
        }
      }
    }

    return order;
  }, [allPhotos.length, columnCount]);

  // Get current position in visual order
  const arrayIndex = photo ? allPhotos.findIndex(p => p.id === photo.id) : -1;
  const visualIndex = visualOrder.indexOf(arrayIndex);
  const hasPrev = visualIndex > 0;
  const hasNext = visualIndex < visualOrder.length - 1;

  const goToPrev = () => {
    if (hasPrev) {
      const prevArrayIndex = visualOrder[visualIndex - 1];
      onNavigate(allPhotos[prevArrayIndex]);
    }
  };

  const goToNext = () => {
    if (hasNext) {
      const nextArrayIndex = visualOrder[visualIndex + 1];
      onNavigate(allPhotos[nextArrayIndex]);
    }
  };

  // Handle keyboard navigation
  useEffect(() => {
    if (!photo) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, visualIndex, visualOrder]);

  // Touch handlers for swipe navigation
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
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) goToNext();
    if (isRightSwipe) goToPrev();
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
      {hasPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); goToPrev(); }}
          aria-label="Previous photo"
          className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 z-50 text-white/40 hover:text-white transition-all p-3 md:p-4 hover:bg-white/10 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Next arrow */}
      {hasNext && (
        <button
          onClick={(e) => { e.stopPropagation(); goToNext(); }}
          aria-label="Next photo"
          className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 z-50 text-white/40 hover:text-white transition-all p-3 md:p-4 hover:bg-white/10 rounded-full"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Photo counter */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-xs md:text-sm tracking-widest font-light">
        {visualIndex + 1} / {allPhotos.length}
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
