'use client';

import React, { useState } from 'react';
import { ProductCard } from './ProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface ProductCarouselProps {
  products: any[];
  itemsPerPage?: number;
  className?: string;
}

export const CarouselProductCard = ProductCard;

export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  products = [],
  itemsPerPage = 4,
  className = '',
}) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Touch Swipe State
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  if (!products || products.length === 0) {
    return null;
  }

  // Chunk products into slides of 4
  const pageSize = itemsPerPage || 4;
  const pages: any[][] = [];
  for (let i = 0; i < products.length; i += pageSize) {
    pages.push(products.slice(i, i + pageSize));
  }
  const totalPages = pages.length;

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : prev));
  };

  // Touch Gesture Handlers
  const minSwipeDistance = 50;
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
    if (isLeftSwipe && currentPage < totalPages - 1) {
      handleNext();
    }
    if (isRightSwipe && currentPage > 0) {
      handlePrev();
    }
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Outer wrapper with px-6 sm:px-8 padding so navigation buttons are positioned cleanly outside the track */}
      <div className="relative px-6 sm:px-8">
        {/* Left Arrow Button (-left-2 sm:-left-3) outside card track */}
        {totalPages > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-md bg-paper border border-line shadow-sm text-ink-900 hover:bg-ink-900 hover:text-white hover:border-ink-900 flex items-center justify-center transition-all disabled:opacity-20 disabled:pointer-events-none focus:outline-none"
            aria-label="Previous slide page"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}

        {/* Right Arrow Button (-right-2 sm:-right-3) outside card track */}
        {totalPages > 1 && (
          <button
            type="button"
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className="absolute -right-2 sm:-right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-md bg-paper border border-line shadow-sm text-ink-900 hover:bg-ink-900 hover:text-white hover:border-ink-900 flex items-center justify-center transition-all disabled:opacity-20 disabled:pointer-events-none focus:outline-none"
            aria-label="Next slide page"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}

        {/* Carousel Sliding Track */}
        <div
          className="overflow-hidden w-full select-none"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
          >
            {pages.map((page, pageIdx) => (
              <div
                key={pageIdx}
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full flex-shrink-0"
              >
                {page.map((prod: any) => (
                  <ProductCard key={prod._id} product={prod} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Horizontal Pagination Indicator Dots / Bar Centered Below Carousel */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-2">
          {pages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentPage(idx)}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                idx === currentPage
                  ? 'w-7 bg-ink-900'
                  : 'w-2 bg-ink-300 hover:bg-ink-500'
              }`}
              aria-label={`Go to slide page ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
