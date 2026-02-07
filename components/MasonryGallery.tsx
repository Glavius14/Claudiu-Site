import React from 'react';
import { Photo } from '../types';

interface MasonryGalleryProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
}

const MasonryGallery: React.FC<MasonryGalleryProps> = ({ photos, onPhotoClick }) => {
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

        {/* Simple Grid - direct images, no complex loading */}
        <div className="masonry-container">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="masonry-item cursor-pointer"
              onClick={() => onPhotoClick(photo)}
            >
              <div className="photo-frame hover-lift">
                <div className="photo-wrapper">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading={index < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="w-full h-auto block"
                    style={{
                      backgroundColor: '#1a1a1a',
                    }}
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
