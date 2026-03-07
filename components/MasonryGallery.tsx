import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Photo } from '../types';

interface MasonryGalleryProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  onVisualOrderChange?: (photoIds: string[]) => void;
}

function useColumnCount() {
  const getCount = () => {
    if (window.innerWidth >= 1280) return 4;
    if (window.innerWidth >= 768) return 3;
    return 2;
  };
  const [cols, setCols] = useState(getCount);
  useEffect(() => {
    const update = () => setCols(getCount());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return cols;
}

// column-count fills items top-to-bottom within each column.
// To display photos in row-major order visually, we pre-sort the array
// so that item at column-major position [col][row] comes from source [row][col].
// Result: photo 0,1,2,3 appear at the top of each column (first visual row),
//         photo 4,5,6,7 appear second, etc.
function reorderForColumnCount(photos: Photo[], cols: number): Photo[] {
  const n = photos.length;
  const rows = Math.ceil(n / cols);
  const result: Photo[] = [];

  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const srcIdx = row * cols + col;
      if (srcIdx < n) {
        result.push(photos[srcIdx]);
      }
    }
  }

  return result;
}

const MasonryGallery: React.FC<MasonryGalleryProps> = ({ photos, onPhotoClick, onVisualOrderChange }) => {
  const cols = useColumnCount();
  const orderedPhotos = reorderForColumnCount([...photos].reverse(), cols);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevOrderRef = useRef<string>('');

  // After every render, read actual DOM positions and report true visual order
  // (left→right, top→bottom, column by column) so the Lightbox navigates correctly.
  // We compare against the previous order to avoid triggering an infinite re-render loop.
  useLayoutEffect(() => {
    if (!containerRef.current || !onVisualOrderChange) return;

    const items = containerRef.current.querySelectorAll<HTMLElement>('[data-photo-id]');
    const positions: { id: string; top: number; left: number }[] = [];

    items.forEach(el => {
      const rect = el.getBoundingClientRect();
      const id = el.getAttribute('data-photo-id')!;
      positions.push({ id, top: Math.round(rect.top), left: Math.round(rect.left) });
    });

    // Group photos by their CSS column (photos in the same column share the same left value).
    // Within each column, sort by top (top→bottom).
    // Then read row by row across columns to get the correct visual navigation order.
    const columnMap = new Map<number, { id: string; top: number }[]>();
    positions.forEach(p => {
      if (!columnMap.has(p.left)) columnMap.set(p.left, []);
      columnMap.get(p.left)!.push({ id: p.id, top: p.top });
    });

    const columns = Array.from(columnMap.entries())
      .sort((a, b) => a[0] - b[0])                                // left → right
      .map(([, items]) => items.sort((a, b) => a.top - b.top));   // top → bottom within col

    const maxRows = Math.max(...columns.map(c => c.length));
    const orderedIds: string[] = [];
    for (let row = 0; row < maxRows; row++) {
      for (const col of columns) {
        if (row < col.length) orderedIds.push(col[row].id);
      }
    }

    const newOrder = orderedIds.join(',');
    if (newOrder !== prevOrderRef.current) {
      prevOrderRef.current = newOrder;
      onVisualOrderChange(orderedIds);
    }
  });

  return (
    <section id="portfolio" className="relative py-16 md:py-24 lg:py-32 bg-[#0d0d0d] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 relative z-10">

        {/* Header Section */}
        <div className="mb-10 md:mb-16 reveal reveal-up">
          <span className="text-stone-700 uppercase tracking-[0.4em] md:tracking-[0.8em] text-[9px] md:text-[10px] mb-3 md:mb-4 block font-black">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-7xl serif text-white italic">
            STILL MOMENTS by CLAUDIU
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-container" ref={containerRef}>
          {orderedPhotos.map((photo) => (
            <div
              key={photo.id}
              data-photo-id={photo.id}
              className="masonry-item cursor-pointer"
              onClick={() => onPhotoClick(photo)}
            >
              <div className="photo-frame hover-lift">
                <div className="photo-wrapper">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                  <div className="photo-overlay"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Background Decorative Element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/3 h-2/3 bg-stone-900/20 blur-[120px] rounded-full -z-0" />
    </section>
  );
};

export default MasonryGallery;
