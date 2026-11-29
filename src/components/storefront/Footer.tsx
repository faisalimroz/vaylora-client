'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, RotateCcw, MapPin, Phone, Mail } from 'lucide-react';
interface FooterProps {
  footerData?: {
    description?: string;
    contentData?: {
      hotline?: string;
      email?: string;
      storeAddress?: string;
      codNotice?: string;
    };
  };
}

export const Footer: React.FC<FooterProps> = ({ footerData }) => {
  const description =
    footerData?.description ||
    'Vaylora — Luxury women\'s fashion, handloom artisanal sarees, bespoke festive lawn, and sculpted contemporary pret in Bangladesh.';
  const hotline = '+880 1674990304';
  const email = footerData?.contentData?.email || 'concierge@vaylorabd.com';
  const storeAddress =
    footerData?.contentData?.storeAddress || 'Road 11, Banani, Dhaka 1213, Bangladesh';
  const codNotice =
    footerData?.contentData?.codNotice ||
    'Cash on Delivery accepted nationwide. Every parcel inspected before dispatch.';

  return (
    <footer className="w-full bg-ink-900 text-paper border-t border-ink-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 text-left mb-14">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="text-2xl font-serif font-bold tracking-[0.25em] text-white uppercase inline-block"
            >
              VAYLORA
            </Link>
            <p className="text-xs text-ink-300 max-w-sm leading-relaxed">
              {description}
            </p>

            <div className="pt-2 space-y-2 text-xs text-ink-300">
              <div className="flex items-center space-x-2">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>{storeAddress}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>{hotline}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                <span>{email}</span>
              </div>
            </div>

            <div className="pt-3 flex items-center space-x-3 text-xs text-gold-400">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span className="text-[11px] text-ink-300">{codNotice}</span>
            </div>
          </div>

          {/* Column 2: Collections */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-ink-300">
              <li>
                <Link href="/shop?category=sarees" className="hover:text-white transition-colors">
                  Artisanal Sarees
                </Link>
              </li>
              <li>
                <Link href="/shop?category=clothes" className="hover:text-white transition-colors">
                  Contemporary Pret
                </Link>
              </li>
              <li>
                <Link href="/shop?sort=newest" className="hover:text-white transition-colors">
                  New Season Edits
                </Link>
              </li>
              <li>
                <Link href="/shop?category=shoes" className="hover:text-white transition-colors">
                  Embellished Footwear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=unstiched" className="hover:text-white transition-colors">
                  Festive Unstitched
                </Link>
              </li>
              <li>
                <Link href="/shop?discounted=true" className="hover:text-gold-400 transition-colors">
                  Exclusive Privileges
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Client Service */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
              Client Service
            </h4>
            <ul className="space-y-2.5 text-xs text-ink-300">
              <li>
                <Link href="/account/orders" className="hover:text-white transition-colors">
                  Live Order Tracking
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white transition-colors">
                  7-Day Doorstep Returns & Exchanges
                </Link>
              </li>
              <li>
                <span className="text-ink-400">Nationwide Cash on Delivery</span>
              </li>
              <li>
                <span className="text-ink-400">Authenticity Guaranteed</span>
              </li>
              <li>
                <span className="text-ink-400">Bespoke Master Tailoring</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Map */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-4">
              Dhaka Flagship
            </h4>

            <div className="p-3 bg-ink-800/80 border border-ink-700 rounded-sm">
              <div className="w-full h-32 rounded-xs overflow-hidden border border-ink-700">
                <iframe
                  title="Vaylora Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4368.518699720624!2d90.40069957533733!3d23.792569378641563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70c4b992e79%3A0xe61a7644d0e58fc3!2sBond%20Center!5e1!3m2!1sen!2sbd!4v1795684384610!5m2!1sen!2sbd"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-center justify-between text-xs text-ink-400 gap-4">
          <p>© {new Date().getFullYear()} Vaylora Bangladesh Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-[11px]">
            <Link href="/terms-of-service" className="hover:text-gold-400 transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy-policy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-gold-400 transition-colors">
              Refund Policy
            </Link>
            <Link href="/blogs" className="hover:text-gold-400 transition-colors">
              Editorial Blogs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
