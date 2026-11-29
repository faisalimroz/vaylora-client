'use client';

import React from 'react';
import Link from 'next/link';
import { resolveImageUrl } from '@/lib/utils';

export interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    slug: string;
    sku?: string;
    basePrice: number;
    discount?: {
      discountType?: string;
      discountValue?: number;
      discountStart?: string;
      discountEnd?: string;
    };
    priceCalculation?: {
      basePrice: number;
      finalPrice: number;
      hasDiscount: boolean;
      discountBadge: string;
      totalStock: number;
      inStock: boolean;
    };
    category?: {
      name: string;
      slug: string;
    };
    images?: Array<{ url: string; alt?: string; isPrimary?: boolean }>;
    variants?: Array<{ size: string; color?: string; stock: number; sku?: string }>;
    media?: Array<{ url: string; type?: string }>;
    tags?: string[];
  };
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  // Dynamic price calculation
  let basePrice = product.basePrice || 0;
  let finalPrice = basePrice;
  let hasDiscount = false;
  let discountBadge = '';

  if (product.priceCalculation) {
    basePrice = product.priceCalculation.basePrice;
    finalPrice = product.priceCalculation.finalPrice;
    hasDiscount = product.priceCalculation.hasDiscount;
    discountBadge = product.priceCalculation.discountBadge;
  } else if (
    product.discount &&
    product.discount.discountType !== 'none' &&
    (product.discount.discountValue || 0) > 0
  ) {
    if (product.discount.discountType === 'percentage') {
      const pct = product.discount.discountValue || 0;
      finalPrice = Math.round(basePrice - (basePrice * pct) / 100);
      hasDiscount = true;
      discountBadge = `-${pct}%`;
    } else if (product.discount.discountType === 'flat') {
      const flat = product.discount.discountValue || 0;
      finalPrice = Math.max(0, basePrice - flat);
      hasDiscount = true;
      discountBadge = `৳${flat.toLocaleString()} OFF`;
    }
  }

  const mediaImages = product.media?.filter((m: any) => m.type === 'image') || [];
  const rawPrimary =
    product.images?.find((img: any) => img.isPrimary)?.url ||
    product.images?.[0]?.url ||
    mediaImages[0]?.url ||
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800';

  const rawSecondary = product.images?.[1]?.url || mediaImages[1]?.url || rawPrimary;

  const primaryImage = resolveImageUrl(rawPrimary);
  const secondaryImage = resolveImageUrl(rawSecondary);

  const totalStock =
    product.variants?.reduce((acc: number, v: any) => acc + (v.stock || 0), 0) ?? 10;
  const inStock = totalStock > 0;

  // Uppercase tracking category label (e.g. CLOTHING)
  const categoryLabel =
    product.category?.name?.toUpperCase() ||
    product.tags?.[0]?.toUpperCase() ||
    'COLLECTION';

  return (
    <div className="group relative flex flex-col text-left transition-all duration-300">
      {/* Tall rounded product image container: aspect-[3/4] bg-stone/40 rounded-2xl */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-stone/40 block"
      >
        <img
          src={primaryImage}
          alt={product.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Secondary image crossfade on hover */}
        {secondaryImage !== primaryImage && (
          <img
            src={secondaryImage}
            alt={product.title}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            loading="lazy"
          />
        )}

        {/* Top-left dark pill badge when discounted */}
        {hasDiscount && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-ink-900 text-white text-[11px] font-mono font-semibold px-3 py-1 shadow-sm">
            {discountBadge}
          </span>
        )}

        {/* Out of Stock ribbon if 0 stock */}
        {!inStock && (
          <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-[1px] flex items-center justify-center z-10">
            <span className="px-3 py-1 bg-ink-900 text-white text-xs uppercase tracking-wider font-semibold rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Left-aligned details below the image */}
      <div className="pt-3.5 pb-1 flex flex-col text-left">
        {/* 1. Uppercase tracking category label */}
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-500 mb-1">
          {categoryLabel}
        </p>

        {/* 2. Product title */}
        <Link
          href={`/product/${product.slug}`}
          className="text-sm sm:text-base font-bold text-ink-900 leading-snug hover:text-gold-600 transition-colors line-clamp-1"
          title={product.title}
        >
          {product.title}
        </Link>

        {/* 3. Price row */}
        <div className="mt-1 flex items-center gap-2 font-mono text-sm">
          <span className="font-bold text-ink-900">
            ৳ {finalPrice.toLocaleString()}
          </span>
          {hasDiscount && (
            <span className="line-through text-ink-400">
              ৳ {basePrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
