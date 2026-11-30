'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { getSiteSettings } from '@/lib/api';
import {
  User as UserIcon,
  ShoppingBag,
  Menu,
  X,
  Shield,
  LogOut,
  ChevronDown,
} from 'lucide-react';

export const DEFAULT_NAV_LINKS = [
  { name: 'Blogs', href: '/blogs' },
  { name: 'Sarees', href: '/shop?category=sarees' },
  { name: 'Clothes', href: '/shop?category=clothes' },
  { name: 'New In', href: '/shop?sort=newest' },
  { name: 'Shoes', href: '/shop?category=shoes' },
  { name: 'Unstiched', href: '/shop?category=unstiched' },
];

interface NavbarProps {
  transparentOnTop?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ transparentOnTop = true }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [navLinks, setNavLinks] = useState(DEFAULT_NAV_LINKS);

  const { user, openAuthModal, logout } = useAuth();
  const { itemsCount, openCart } = useCart();

  useEffect(() => {
    let isMounted = true;

    getSiteSettings()
      .then((res) => {
        if (
          isMounted &&
          res?.success &&
          res.settings?.navMenus &&
          res.settings.navMenus.length > 0
        ) {
          const activeMenus = res.settings.navMenus
            .filter((item: any) => item.isActive !== false)
            .sort((a: any, b: any) => (a.order || 0) - (b.order || 0))
            .slice(0, 6)
            .map((item: any) => ({
              name: item.label,
              href: item.href,
            }));

          if (activeMenus.length > 0) {
            setNavLinks(activeMenus);
          }
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSticky = isScrolled || !transparentOnTop;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-[68px] bg-paper/95 backdrop-blur-md border-b border-line text-ink-900">
        <div className="relative mx-auto h-full px-4 sm:px-6 lg:px-6 2xl:px-8 flex items-center justify-between">
          {/* Mobile menu trigger and desktop navigation */}
          <div className="flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-ink-900 focus:outline-none lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <nav className="hidden lg:flex items-center lg:space-x-3 xl:space-x-5 2xl:space-x-7 lg:text-[11px] xl:text-xs font-medium uppercase lg:tracking-normal xl:tracking-wider text-ink-900">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-gold-500 transition-colors py-1 relative group whitespace-nowrap"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-500 transition-all duration-200 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Centered brand logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
            <Link
              href="/"
              className="pointer-events-auto hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.25em] text-ink-900 uppercase">
                VAYLORA
              </span>
            </Link>
          </div>

          {/* Right-side account and cart icons */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 xl:space-x-4 shrink-0">
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center space-x-1 p-1.5 text-xs text-ink-900 hover:text-gold-500 transition-colors rounded-sm font-medium whitespace-nowrap"
                  >
                    <UserIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                    <span className="hidden md:inline-block max-w-[75px] xl:max-w-[100px] truncate">
                      {user.name
                        ? user.name.trim().split(/\s+/)[0]
                        : user.email
                          ? user.email.split('@')[0]
                          : 'Account'}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-paper border border-line shadow-dropdown rounded-sm py-2 text-left animate-fadeIn">
                      <div className="px-4 py-2 border-b border-line text-xs">
                        <p className="font-semibold text-ink-900 truncate">
                          {user.name ||
                            (user.email ? user.email.split('@')[0] : 'Account')}
                        </p>
                        <p className="text-[11px] text-ink-500 truncate">
                          {user.email || user.phone}
                        </p>
                      </div>

                      {user.role === 'admin' && (
                        <Link
                          href="/admin"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-2 text-xs font-semibold text-gold-500 hover:bg-cream transition-colors"
                        >
                          <Shield className="w-3.5 h-3.5 mr-2" />
                          Admin Panel
                        </Link>
                      )}

                      <Link
                        href="/account"
                        onClick={() => setUserDropdownOpen(false)}
                        className="block px-4 py-2 text-xs text-ink-800 hover:bg-cream transition-colors"
                      >
                        My Account
                      </Link>

                      <Link
                        href="/account/orders"
                        onClick={() => setUserDropdownOpen(false)}
                        className="block px-4 py-2 text-xs text-ink-800 hover:bg-cream transition-colors"
                      >
                        Orders &amp; Live Tracking
                      </Link>

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full text-left flex items-center px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal()}
                  className="p-2 text-ink-900 hover:text-gold-500 transition-colors"
                  title="Sign In"
                  aria-label="Sign in"
                >
                  <UserIcon className="w-4 h-4 xl:w-5 xl:h-5" />
                </button>
              )}
            </div>

            <button
              onClick={openCart}
              className="relative p-2 text-ink-900 hover:text-gold-500 transition-colors"
              title="Shopping Bag"
              aria-label="Shopping bag"
            >
              <ShoppingBag className="w-4 h-4 xl:w-5 xl:h-5" />
              {itemsCount > 0 && (
                <span className="absolute top-1 right-0.5 bg-ink-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scaleIn">
                  {itemsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-paper border-b border-line shadow-lg px-6 py-6 space-y-4 animate-fadeIn">
            <nav className="flex flex-col space-y-3 text-sm font-medium uppercase tracking-wider text-ink-900">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 border-b border-line/50 hover:text-gold-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
