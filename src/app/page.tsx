'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/storefront/Navbar';
import { Hero } from '@/components/storefront/Hero';
import { TrustStrip } from '@/components/storefront/TrustStrip';
import { CategoriesGrid } from '@/components/storefront/CategoriesGrid';
import { ProductCard } from '@/components/storefront/ProductCard';
import { ProductCarousel } from '@/components/storefront/ProductCarousel';
import { DiscountProductsSection } from '@/components/storefront/DiscountProductsSection';
import { FAQSection } from '@/components/storefront/FAQSection';
import { ShopTheLookSection } from '@/components/storefront/ShopTheLookSection';
import { Footer } from '@/components/storefront/Footer';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { resolveImageUrl } from '@/lib/utils';

interface StorefrontData {
  cms: Record<string, any>;
  categories: any[];
  products: any[];
  looks: any[];
  reviews: any[];
  faqs: any[];
}

async function getStorefrontData(): Promise<StorefrontData> {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  try {
    const [cmsRes, categoriesRes, productsRes, looksRes, reviewsRes, faqsRes] = await Promise.all([
      fetch(`${API_URL}/cms/sections`, { cache: 'no-store' }).catch(() => null),
      fetch(`${API_URL}/categories`, { cache: 'no-store' }).catch(() => null),
      fetch(`${API_URL}/products?limit=24`, { cache: 'no-store' }).catch(() => null),
      fetch(`${API_URL}/shop-the-look`, { cache: 'no-store' }).catch(() => null),
      fetch(`${API_URL}/reviews`, { cache: 'no-store' }).catch(() => null),
      fetch(`${API_URL}/faqs`, { cache: 'no-store' }).catch(() => null),
    ]);

    const cmsData = cmsRes?.ok ? await cmsRes.json() : { sectionMap: {} };
    const categoriesData = categoriesRes?.ok ? await categoriesRes.json() : { categories: [] };
    const productsData = productsRes?.ok ? await productsRes.json() : { products: [] };
    const looksData = looksRes?.ok ? await looksRes.json() : { looks: [] };
    const reviewsData = reviewsRes?.ok ? await reviewsRes.json() : { reviews: [] };
    const faqsData = faqsRes?.ok ? await faqsRes.json() : { faqs: [] };

    return {
      cms: cmsData?.sectionMap || {},
      categories: categoriesData?.categories || [],
      products: productsData?.products || [],
      looks: looksData?.looks || [],
      reviews: reviewsData?.reviews || [],
      faqs: faqsData?.faqs || [],
    };
  } catch (error) {
    console.error('Error fetching storefront data:', error);
    return { cms: {}, categories: [], products: [], looks: [], reviews: [], faqs: [] };
  }
}

export default function HomePage() {
  const [storefront, setStorefront] = useState<StorefrontData>({
    cms: {},
    categories: [],
    products: [],
    looks: [],
    reviews: [],
    faqs: [],
  });
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    let active = true;
    getStorefrontData().then((data) => {
      if (active) {
        setStorefront(data);
        setReviewIndex(0);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const { cms, categories, products, looks, reviews, faqs } = storefront;

  const visibleReviewCount = 3;
  const canSlideReviews = reviews.length > visibleReviewCount;

  const handlePrevReview = () => {
    if (!reviews.length) return;
    setReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNextReview = () => {
    if (!reviews.length) return;
    setReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const displayedReviews =
    reviews.length > 0
      ? Array.from(
          { length: Math.min(visibleReviewCount, reviews.length) },
          (_, offset) => reviews[(reviewIndex + offset) % reviews.length]
        )
      : [];

  const heroData = cms['hero'] || {
    title: 'Elegance in Every Thread.',
    badgeText: 'New Season · Festive Edit',
    description: 'Handloom Jamdani Sarees, Embroidered Festive Lawn, and Sculpted Contemporary Pret. 100% Cash on Delivery nationwide with 7-day exchanges.',
    ctaText: 'Shop Sarees',
    ctaLink: '/shop?category=sarees',
    secondaryCtaText: 'Shop Unstitched',
    secondaryCtaLink: '/shop?category=unstiched',
  };

  const trustStripData = cms['trust_strip']?.contentData;
  const primaryLook = looks[0];

  // Helper category product filters
  const sareesProducts = products.filter(
    (p: any) =>
      p.category?.slug === 'sarees' ||
      p.category?.slug === 'saree' ||
      p.tags?.some((t: string) => /saree|jamdani|silk|handloom/i.test(t))
  );

  const clothesProducts = products.filter(
    (p: any) =>
      p.category?.slug === 'clothes' ||
      p.category?.slug === 'clothing' ||
      p.tags?.some((t: string) => /pret|kurti|dress|co-ord|clothing|clothes/i.test(t))
  );

  const shoesProducts = products.filter(
    (p: any) =>
      p.category?.slug === 'shoes' ||
      p.category?.slug === 'footwear' ||
      p.category?.slug === 'sneakers' ||
      p.tags?.some((t: string) => /shoe|khussa|jutti|heel|footwear/i.test(t))
  );

  const unstitchedProducts = products.filter(
    (p: any) =>
      p.category?.slug === 'unstiched' ||
      p.category?.slug === 'unstitched' ||
      p.tags?.some((t: string) => /unstitched|unstiched|lawn|festive lawn/i.test(t))
  );

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      {/* Main Navbar */}
      <Navbar transparentOnTop={true} />

      {/* Hero Section */}
      <main className="pt-[68px]">
        <h1 className="sr-only">Vaylora Luxury Women's Fashion, Artisanal Sarees & Contemporary Pret in Bangladesh</h1>
        <Hero sectionData={heroData} />
      </main>

      {/* Trust Strip */}
      <TrustStrip contentData={trustStripData} />

      {/* Featured Categories Grid */}
      <CategoriesGrid
        categories={categories}
        title={cms['featured_categories']?.title || 'Curated Categories'}
        subtitle={cms['featured_categories']?.subtitle || 'Explore the Vaylora universe'}
      />

      {/* 1. New In Shelf */}
      <section className="w-full py-16 lg:py-20 bg-paper border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 text-left">
            <div>
              <p className="text-xs uppercase tracking-overline text-gold-500 font-semibold mb-1">
                {cms['new_arrivals']?.subtitle || 'New Season Release'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
                {cms['new_arrivals']?.title || 'New In: Festive Edit'}
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="mt-3 sm:mt-0 text-xs font-semibold text-ink-900 uppercase tracking-wider hover:text-gold-500 transition-colors inline-flex items-center"
            >
              View Full Collection <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          <ProductCarousel products={products} />
        </div>
      </section>

      {/* 2. Privilege Offers / Discount Products Section */}
      <DiscountProductsSection products={products} />

      {/* 3. Sarees Shelf */}
      <section className="w-full py-16 lg:py-20 bg-paper border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 text-left">
            <div>
              <p className="text-xs uppercase tracking-overline text-gold-500 font-semibold mb-1">
                Dhaka Jamdani & Handloom Silk
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
                Artisanal Sarees
              </h2>
            </div>
            <Link
              href="/shop?category=sarees"
              className="mt-3 sm:mt-0 text-xs font-semibold text-ink-900 uppercase tracking-wider hover:text-gold-500 transition-colors inline-flex items-center"
            >
              All Sarees <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          <ProductCarousel
            products={sareesProducts.length > 0 ? sareesProducts : products}
          />
        </div>
      </section>

      {/* 4. Clothes Shelf */}
      <section className="w-full py-16 lg:py-20 bg-cream/30 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 text-left">
            <div>
              <p className="text-xs uppercase tracking-overline text-gold-500 font-semibold mb-1">
                Ready-to-Wear Co-ords, Kurtis & Festive Gowns
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
                Contemporary Pret & Clothes
              </h2>
            </div>
            <Link
              href="/shop?category=clothes"
              className="mt-3 sm:mt-0 text-xs font-semibold text-ink-900 uppercase tracking-wider hover:text-gold-500 transition-colors inline-flex items-center"
            >
              All Clothes <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          <ProductCarousel
            products={clothesProducts.length > 0 ? clothesProducts : products}
          />
        </div>
      </section>

      {/* Shop the Look Section (Curated Ensemble Bundle) */}
      {primaryLook && <ShopTheLookSection look={primaryLook} />}

      {/* 5. Shoes Shelf */}
      <section className="w-full py-16 lg:py-20 bg-paper border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 text-left">
            <div>
              <p className="text-xs uppercase tracking-overline text-gold-500 font-semibold mb-1">
                Handcrafted Khussa, Mules & Zari Juttis
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
                Embellished Shoes
              </h2>
            </div>
            <Link
              href="/shop?category=shoes"
              className="mt-3 sm:mt-0 text-xs font-semibold text-ink-900 uppercase tracking-wider hover:text-gold-500 transition-colors inline-flex items-center"
            >
              All Shoes <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          <ProductCarousel
            products={shoesProducts.length > 0 ? shoesProducts : products}
          />
        </div>
      </section>

      {/* 6. Unstiched Shelf */}
      <section className="w-full py-16 lg:py-20 bg-cream/30 border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 text-left">
            <div>
              <p className="text-xs uppercase tracking-overline text-gold-500 font-semibold mb-1">
                3-Piece Embroidered Suits & Bespoke Master-Tailoring
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
                Festive Unstitched
              </h2>
            </div>
            <Link
              href="/shop?category=unstiched"
              className="mt-3 sm:mt-0 text-xs font-semibold text-ink-900 uppercase tracking-wider hover:text-gold-500 transition-colors inline-flex items-center"
            >
              All Unstitched <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>

          <ProductCarousel
            products={unstitchedProducts.length > 0 ? unstitchedProducts : products}
          />
        </div>
      </section>

      {/* Collector's Edit Editorial Banner */}
      <section className="w-full py-16 lg:py-24 bg-ink-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1600"
            alt="Artisanal Weaving"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 rounded-sm text-xs uppercase tracking-overline text-gold-300 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            {cms['collectors_edit']?.badgeText || 'Numbered Artisanal Editions'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white">
            {cms['collectors_edit']?.title || 'The Collector’s Edit'}
          </h2>
          <p className="text-xs sm:text-sm text-ink-300 max-w-2xl mx-auto leading-relaxed">
            {cms['collectors_edit']?.description ||
              'Handwoven Jamdani motifs, bespoke zari embroidery, and pure festive unstitched fabrics crafted for connoisseurs of understated luxury in Bangladesh.'}
          </p>
          <div className="pt-4">
            <Link href="/shop?category=sarees">
              <Button variant="primary" size="lg" className="bg-paper text-ink-900 hover:bg-white px-8">
                {cms['collectors_edit']?.ctaText || 'Discover The Edit'}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Verified Reviews / Testimonials (Admin-Controlled & Real-Time) */}
      {displayedReviews.length > 0 && (
        <section className="w-full py-16 lg:py-20 bg-cream/60 border-t border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-center sm:text-left">
              <div>
                <p className="text-xs uppercase tracking-overline text-gold-500 font-semibold mb-1">
                  {cms['reviews_section']?.subtitle || 'Our Clients'}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-900">
                  {cms['reviews_section']?.title || 'Client Voices & Editorial Reviews'}
                </h2>
              </div>

              {canSlideReviews && (
                <div className="flex items-center justify-center sm:justify-end gap-2">
                  <button
                    type="button"
                    onClick={handlePrevReview}
                    aria-label="Previous review"
                    className="w-10 h-10 rounded-full bg-paper border border-line text-ink-900 hover:bg-ink-900 hover:text-paper hover:border-ink-900 flex items-center justify-center transition-colors shadow-xs"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextReview}
                    aria-label="Next review"
                    className="w-10 h-10 rounded-full bg-paper border border-line text-ink-900 hover:bg-ink-900 hover:text-paper hover:border-ink-900 flex items-center justify-center transition-colors shadow-xs"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {displayedReviews.map((review: any, i: number) => {
                const initials = (review.customerName || 'V')
                  .split(' ')
                  .map((n: string) => n[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase();

                return (
                  <div
                    key={`${review._id || i}-${reviewIndex}`}
                    className="p-6 bg-paper border border-line rounded-sm space-y-4 shadow-card flex flex-col justify-between transition-all hover:border-ink-400"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-gold-500">
                          {[...Array(review.rating || 5)].map((_, s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        {review.categoryLabel && (
                          <span className="text-[10px] font-mono uppercase tracking-wider text-ink-500 font-semibold px-2 py-0.5 bg-stone/40 rounded-xs border border-line">
                            {review.categoryLabel}
                          </span>
                        )}
                      </div>

                      {review.title && (
                        <h3 className="text-xs font-bold uppercase tracking-wider text-ink-900 line-clamp-1">
                          {review.title}
                        </h3>
                      )}

                      <p className="text-xs text-ink-800 leading-relaxed italic">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </div>

                    <div className="pt-3 border-t border-line/60 flex items-center space-x-3">
                      {review.avatarUrl ? (
                        <img
                          src={resolveImageUrl(review.avatarUrl)}
                          alt={review.customerName}
                          className="w-9 h-9 rounded-full object-cover border border-line shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-cream text-gold-600 font-mono font-bold text-xs flex items-center justify-center border border-line shrink-0">
                          {initials}
                        </div>
                      )}
                      <div className="truncate">
                        <p className="text-xs font-bold text-ink-900 truncate">
                          {review.customerName}
                        </p>
                        <p className="text-[11px] text-ink-500 truncate">
                          {review.customerLocation}
                          {review.productName && (
                            <> · <span className="text-ink-700 italic">{review.productName}</span></>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {canSlideReviews && (
              <div className="flex items-center justify-center gap-1.5 mt-8">
                {reviews.map((_: any, dotIdx: number) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => setReviewIndex(dotIdx)}
                    aria-label={`Go to review ${dotIdx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      dotIdx === reviewIndex
                        ? 'w-6 bg-ink-900'
                        : 'w-1.5 bg-ink-300 hover:bg-ink-500'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Frequently Asked Questions Section */}
      <FAQSection initialFaqs={faqs} />

      {/* Global Storefront Footer */}
      <Footer footerData={cms['footer']} />
    </div>
  );
}