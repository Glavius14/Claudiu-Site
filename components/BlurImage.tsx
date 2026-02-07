import React, { useState } from 'react';
import { getPlaceholder } from '../image-placeholders';

interface BlurImageProps {
    src: string;
    alt: string;
    className?: string;
    aspectRatio?: string;
    onClick?: () => void;
    priority?: boolean;
}

/**
 * BlurImage - Progressive image loading with LQIP blur-up effect
 * 
 * Features:
 * - Shows blur placeholder immediately
 * - Native lazy loading for reliable performance
 * - Smooth fade transition when image loads
 * - GPU-accelerated animations (opacity only)
 */
const BlurImage: React.FC<BlurImageProps> = ({
    src,
    alt,
    className = '',
    aspectRatio,
    onClick,
    priority = false,
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    // Get blur placeholder for this image
    const placeholder = getPlaceholder(src);

    // Handle image load
    const handleLoad = () => {
        setIsLoaded(true);
    };

    // Handle image error - retry once
    const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
        const img = e.currentTarget;
        // Try reloading once by adding a cache buster
        if (!img.dataset.retried) {
            img.dataset.retried = 'true';
            img.src = src + (src.includes('?') ? '&' : '?') + 'retry=' + Date.now();
        } else {
            setHasError(true);
            setIsLoaded(true);
        }
    };

    return (
        <div
            className={`blur-image-container ${className}`}
            style={{ aspectRatio: aspectRatio || 'auto' }}
            onClick={onClick}
        >
            {/* Blur Placeholder - always visible initially */}
            <img
                src={placeholder}
                alt=""
                aria-hidden="true"
                className={`blur-placeholder ${isLoaded ? 'loaded' : ''}`}
            />

            {/* Full Resolution Image - always render, use native lazy loading */}
            {!hasError && (
                <img
                    src={src}
                    alt={alt}
                    loading={priority ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={priority ? 'high' : 'auto'}
                    onLoad={handleLoad}
                    onError={handleError}
                    className={`blur-image ${isLoaded ? 'loaded' : ''}`}
                />
            )}

            {/* Error State */}
            {hasError && (
                <div className="absolute inset-0 flex items-center justify-center bg-stone-900 text-stone-600">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            )}
        </div>
    );
};

export default BlurImage;
