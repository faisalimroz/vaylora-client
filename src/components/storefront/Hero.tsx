'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { resolveImageUrl } from '@/lib/utils';

export interface HeroSlideItem {
  id: string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  mediaType?: 'image' | 'video';
  mediaUrl?: string;
  image?: {
    url: string;
    publicId?: string;
    alt?: string;
  };
  isActive?: boolean;
  order?: number;
  displayOrder?: number;
}

interface HeroProps {
  sectionData?: {
    title?: string;
    subtitle?: string;
    badgeText?: string;
    description?: string;
    ctaText?: string;
    ctaLink?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
    images?: Array<{ url: string; alt?: string }>;
    contentData?: {
      slides?: HeroSlideItem[];
    };
  };
}

const DEFAULT_SLIDES: HeroSlideItem[] = [
  {
    id: 'default-slide-1',
    title: 'Elegance in Every Thread.',
    subtitle: "FESTIVE LAWN '26",
    badgeText: 'New Season · Festive Edit',
    description:
      'Embroidered 3-piece unstitched suits with bespoke master-tailoring and nationwide Cash on Delivery.',
    ctaText: 'Shop Unstitched',
    ctaLink: '/shop?category=unstiched',
    secondaryCtaText: 'Explore Sarees',
    secondaryCtaLink: '/shop?category=sarees',
    mediaType: 'image',
    mediaUrl:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1800',
    image: {
      url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1800',
      alt: 'Vaylora Festive Lawn Editorial',
    },
    isActive: true,
  },
  {
    id: 'default-slide-2',
    title: 'The Heritage Jamdani Saree.',
    subtitle: 'HANDLOOM LUXURY',
    badgeText: 'Artisanal Heritage',
    description:
      'Centuries of weaving artistry captured in sheer cotton-silk weaves crafted by master artisans in Dhaka.',
    ctaText: 'Discover Sarees',
    ctaLink: '/shop?category=sarees',
    secondaryCtaText: 'View Collection',
    secondaryCtaLink: '/shop?category=sarees',
    mediaType: 'image',
    mediaUrl:
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1800',
    image: {
      url: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1800',
      alt: 'Handloom Jamdani Saree',
    },
    isActive: true,
  },
  {
    id: 'default-slide-3',
    title: 'Sculpted Contemporary Pret.',
    subtitle: 'READY-TO-WEAR',
    badgeText: 'Bestseller · Co-ord Sets',
    description:
      'Tailored kurtis, embroidered co-ords, and festive dresses designed for effortless elegance.',
    ctaText: 'Shop Clothes',
    ctaLink: '/shop?category=clothes',
    secondaryCtaText: 'New Arrivals',
    secondaryCtaLink: '/shop?sort=newest',
    mediaType: 'image',
    mediaUrl:
      'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&q=80&w=1800',
    image: {
      url: 'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&q=80&w=1800',
      alt: 'Contemporary Luxury Pret',
    },
    isActive: true,
  },
  {
    id: 'default-slide-4',
    title: 'Splendor in Every Step.',
    subtitle: 'ARTISANAL FOOTWEAR',
    badgeText: 'Handcrafted Khussa & Juttis',
    description:
      'Zari embroidery, plush cushioned soles, and celebratory footwear for festive occasions.',
    ctaText: 'Shop Shoes',
    ctaLink: '/shop?category=shoes',
    secondaryCtaText: 'Inspect Sizing',
    secondaryCtaLink: '/shop?category=shoes',
    mediaType: 'image',
    mediaUrl:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1800',
    image: {
      url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1800',
      alt: 'Handcrafted Embellished Shoes',
    },
    isActive: true,
  },
];

export const isSlideVideo = (slide?: HeroSlideItem): boolean => {
  if (!slide) return false;
  if (slide.mediaType === 'video') return true;

  const url = slide.mediaUrl || slide.image?.url || '';
  return /\.(mp4|webm|mov|ogg)(?:$|[?#])/i.test(url);
};

export const getSlideMediaUrl = (slide?: HeroSlideItem): string => {
  if (!slide) return '';
  return slide.mediaUrl || slide.image?.url || '';
};

export const Hero: React.FC<HeroProps> = ({ sectionData }) => {
  const rawSlides = sectionData?.contentData?.slides;

  const activeSlides = useMemo(() => {
    if (Array.isArray(rawSlides) && rawSlides.length > 0) {
      const active = rawSlides.filter((slide) => slide.isActive !== false);
      if (active.length > 0) {
        return active;
      }
    }

    return DEFAULT_SLIDES;
  }, [rawSlides]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const dotsContainerRef = useRef<HTMLDivElement | null>(null);
  const dotButtonRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const totalSlides = activeSlides.length;

  // Keep the selected index valid if the slide data changes.
  useEffect(() => {
    setCurrentIndex((index) => (index >= totalSlides ? 0 : index));
  }, [totalSlides]);

  // Keep the active pagination dot centered when there are many slides.
  useEffect(() => {
    const container = dotsContainerRef.current;
    const activeDot = dotButtonRefs.current[currentIndex];
    if (!container || !activeDot) return;

    const targetLeft =
      activeDot.offsetLeft - container.clientWidth / 2 + activeDot.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [currentIndex, totalSlides]);

  const nextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setCurrentIndex((index) => (index + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setCurrentIndex((index) => (index - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const currentSlide = activeSlides[currentIndex] || activeSlides[0];
  const currentIsVideo = isSlideVideo(currentSlide);

  // Images display for 3 seconds. Videos advance through their onEnded event.
  useEffect(() => {
    if (isPaused || totalSlides <= 1 || currentIsVideo) return;

    const timer = window.setTimeout(nextSlide, 3000);
    return () => window.clearTimeout(timer);
  }, [currentIndex, currentIsVideo, isPaused, nextSlide, totalSlides]);

  // Pause inactive videos; start the current video when its slide is selected.
  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([indexString, video]) => {
      if (!video) return;

      const index = Number(indexString);

      if (index === currentIndex) {
        video.currentTime = 0;

        if (!isPaused) {
          video.play().catch(() => {
            // Playback can be blocked by the browser; the user can still navigate manually.
          });
        } else {
          video.pause();
        }
      } else {
        video.pause();
      }
    });
  }, [currentIndex, isPaused]);

  if (!currentSlide) return null;

  return (
    <section
      className="relative w-full h-[88vh] min-h-[640px] max-h-[920px] bg-ink-900 overflow-hidden flex items-end select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero Carousel"
    >
      {/* Background slides */}
      {activeSlides.map((slide, index) => {
        const isCurrent = index === currentIndex;
        const isVideo = isSlideVideo(slide);
        const rawUrl = getSlideMediaUrl(slide);
        const mediaUrl =
          resolveImageUrl(rawUrl) ||
          DEFAULT_SLIDES[0].image?.url ||
          '';

        return (
          <div
            key={slide.id || index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isCurrent
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {isVideo ? (
              <video
                ref={(element) => {
                  videoRefs.current[index] = element;
                }}
                src={mediaUrl}
                muted
                playsInline
                loop={totalSlides === 1}
                preload={isCurrent ? 'auto' : 'metadata'}
                onEnded={() => {
                  if (index === currentIndex) nextSlide();
                }}
                onError={() => {
                  if (index === currentIndex) {
                    window.setTimeout(nextSlide, 3000);
                  }
                }}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <img
                src={mediaUrl}
                alt={slide.image?.alt || slide.title}
                className="w-full h-full object-cover object-center"
              />
            )}
          </div>
        );
      })}

      {/* Hero content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-16 lg:pb-24 w-full">
        <div className="max-w-2xl text-left space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {currentSlide.badgeText && (
              <span className="inline-block px-3 py-1 bg-paper/20 backdrop-blur-md border border-paper/30 text-paper text-xs uppercase tracking-overline font-medium rounded-sm">
                {currentSlide.badgeText}
              </span>
            )}

            {currentSlide.subtitle && (
              <span className="text-[11px] font-mono tracking-widest uppercase text-white font-semibold">
                {currentSlide.subtitle}
              </span>
            )}
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white font-sans leading-[1.05] transition-all duration-500">
            {currentSlide.title}
          </h1>

          {currentSlide.description && (
            <p className="text-sm sm:text-base text-paper/85 max-w-xl font-normal leading-relaxed">
              {currentSlide.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3.5 pt-4">
            <Link href={currentSlide.ctaLink || '/shop'}>
              <Button
                variant="primary"
                size="lg"
                className="bg-paper text-ink-900 hover:bg-white px-8"
              >
                {currentSlide.ctaText || 'Shop the Collection'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>

            {currentSlide.secondaryCtaText && (
              <Link href={currentSlide.secondaryCtaLink || '/shop'}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-paper/40 text-paper hover:bg-paper/15 px-7"
                >
                  {currentSlide.secondaryCtaText}
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Previous / next controls */}
      {totalSlides > 1 && (
        <div className="absolute inset-y-0 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
          <button
            type="button"
            onClick={prevSlide}
            className="pointer-events-auto p-2.5 rounded-full bg-ink-900/40 hover:bg-ink-900/80 text-white/80 hover:text-white backdrop-blur border border-white/10 transition-all hover:scale-110 focus:outline-none"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="pointer-events-auto p-2.5 rounded-full bg-ink-900/40 hover:bg-ink-900/80 text-white/80 hover:text-white backdrop-blur border border-white/10 transition-all hover:scale-110 focus:outline-none"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Dots navigation */}
      {totalSlides > 1 && (
        <div className="absolute bottom-5 sm:bottom-6 inset-x-4 sm:inset-x-auto sm:right-6 lg:right-12 z-30 flex justify-center sm:justify-end pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2.5 max-w-full sm:max-w-[min(32rem,calc(100vw-3rem))] bg-ink-900/60 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/15">
            <div
              ref={dotsContainerRef}
              className="flex items-center gap-1.5 overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {activeSlides.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  ref={(el) => {
                    dotButtonRefs.current[dotIndex] = el;
                  }}
                  type="button"
                  onClick={() => goToSlide(dotIndex)}
                  className={`h-1.5 rounded-full flex-shrink-0 transition-all duration-300 focus:outline-none ${
                    dotIndex === currentIndex
                      ? 'w-6 bg-gold-400'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                />
              ))}
            </div>
            {totalSlides > 5 && (
              <span className="text-[10px] font-mono text-white/80 tabular-nums flex-shrink-0 pl-2 border-l border-white/15">
                {currentIndex + 1}/{totalSlides}
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export const HeroCarousel = Hero;
