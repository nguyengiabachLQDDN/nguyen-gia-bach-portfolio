'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';

interface CarouselImage {
  src: string;
  alt: string;
  portrait?: boolean;
}

interface CommunityCarouselProps {
  images: CarouselImage[];
  campaignTitle: string;
}

export default function CommunityCarousel({ images, campaignTitle }: CommunityCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [portraitMap, setPortraitMap] = useState<Record<string, boolean>>({});

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevImage();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextImage();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setCurrentIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setCurrentIndex(images.length - 1);
    }
  };

  if (!images || images.length === 0) return null;

  const currentPhoto = images[currentIndex];
  const isPortrait = currentPhoto.portrait === true || Boolean(portraitMap[currentPhoto.src]);

  return (
    <div
      className="community-carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label={`${campaignTitle} photo gallery. Use left and right arrow keys when focused.`}
    >
      <div className={isPortrait ? 'community-carousel-viewport is-portrait' : 'community-carousel-viewport'}>
        {isPortrait ? (
          <Image
            src={currentPhoto.src}
            alt=""
            aria-hidden="true"
            fill
            sizes="120px"
            className="carousel-ambient-bg"
          />
        ) : null}

        <Image
          src={currentPhoto.src}
          alt={currentPhoto.alt || `${campaignTitle} - photo ${currentIndex + 1}`}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 540px"
          className={isPortrait ? 'community-carousel-image community-carousel-image--contain' : 'community-carousel-image'}
          onLoad={(e) => {
            const { naturalWidth, naturalHeight } = e.currentTarget;
            const vertical = naturalHeight > naturalWidth;
            setPortraitMap((prev) =>
              prev[currentPhoto.src] === vertical ? prev : { ...prev, [currentPhoto.src]: vertical },
            );
          }}
        />

        {/* Navigation arrows */}
        <button
          type="button"
          onClick={prevImage}
          className="carousel-nav-btn carousel-prev-btn"
          aria-label="Previous photo"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={nextImage}
          className="carousel-nav-btn carousel-next-btn"
          aria-label="Next photo"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Counter badge overlay */}
        <div className="carousel-counter-pill" aria-live="polite">
          <span>{String(currentIndex + 1).padStart(2, '0')}</span> / {String(images.length).padStart(2, '0')}
        </div>
      </div>

      {/* Pagination dots */}
      <div className="carousel-pagination" role="tablist" aria-label="Photo dots">
        {images.map((img, index) => (
          <button
            key={img.src}
            type="button"
            role="tab"
            aria-selected={index === currentIndex}
            aria-label={`Go to photo ${index + 1}`}
            onClick={() => setCurrentIndex(index)}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
