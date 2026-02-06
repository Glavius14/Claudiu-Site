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

        {/* True Masonry Grid using CSS columns */}
        <div className="masonry-container">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="masonry-item cursor-pointer"
              onClick={() => onPhotoClick(photo)}
            >
              <div className="photo-frame">
                <div className="photo-wrapper">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="lazy"
                    className="photo-image"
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

      <style jsx>{`
        .masonry-container {
          column-count: 2;
          column-gap: 8px;
        }

        .masonry-item {
          break-inside: avoid;
          page-break-inside: avoid;
          margin-bottom: 8px;
          display: inline-block;
          width: 100%;
        }

        .photo-frame {
          background: white;
          padding: 4px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: box-shadow 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .photo-frame:hover {
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
        }

        .photo-wrapper {
          position: relative;
          overflow: hidden;
        }

        .photo-image {
          width: 100%;
          height: auto;
          display: block;
          transform: scale(1);
          transform-origin: center center;
          will-change: transform;
          transition: transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1);
        }

        .photo-frame:hover .photo-image {
          transform: scale(1.03);
        }

        .photo-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0);
          pointer-events: none;
          will-change: background;
          transition: background 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .photo-frame:hover .photo-overlay {
          background: rgba(0, 0, 0, 0.15);
        }

        @media (min-width: 640px) {
          .masonry-container {
            column-count: 2;
            column-gap: 12px;
          }
          .masonry-item {
            margin-bottom: 12px;
          }
          .photo-frame {
            padding: 5px;
          }
        }

        @media (min-width: 768px) {
          .masonry-container {
            column-count: 3;
            column-gap: 16px;
          }
          .masonry-item {
            margin-bottom: 16px;
          }
          .photo-frame {
            padding: 6px;
          }
        }

        @media (min-width: 1024px) {
          .masonry-container {
            column-count: 3;
            column-gap: 20px;
          }
          .masonry-item {
            margin-bottom: 20px;
          }
        }

        @media (min-width: 1280px) {
          .masonry-container {
            column-count: 4;
            column-gap: 20px;
          }
          .masonry-item {
            margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default MasonryGallery;
