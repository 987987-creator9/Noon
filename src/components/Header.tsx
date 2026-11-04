'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, FileText, Package, User, Shield, ChevronDown } from 'lucide-react';
import { BusinessSettings, BuyerProfile } from '@/types';
import AnnouncementBar from './AnnouncementBar';

interface HeaderProps {
  settings: BusinessSettings;
  user?: BuyerProfile | null;
}

export default function Header({ settings, user }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/#about' },
    {
      name: 'Our Products',
      href: '/products',
      hasDropdown: true,
      subItems: [
        { name: 'Category A: Regular Makhana (3-7 Suta)', href: '/products?category=REGULAR' },
        { name: 'Category B: Mixed Size Makhana', href: '/products?category=MIXED' },
        { name: 'Category C: Handpicked Makhana', href: '/products?category=HANDPICKED' },
      ],
    },
    { name: 'Size & Grade Comparison', href: '/compare' },
    { name: 'Quality & Processing', href: '/quality' },
    { name: 'Packaging', href: '/packaging' },
    { name: 'Export & Supply', href: '/export' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full no-print">
      <AnnouncementBar settings={settings} />

      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-dark/95 backdrop-blur-md shadow-xl border-b border-brand-primary/50 text-white'
            : 'bg-brand-dark text-white border-b border-brand-primary/30'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo & Name */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center font-serif text-brand-dark font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
                M
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-amber-50 group-hover:text-brand-gold transition-colors block">
                  {settings.brandName}
                </span>
                <span className="text-[10px] text-amber-200/70 tracking-widest uppercase block -mt-1 font-sans">
                  Digital B2B Showroom
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1 font-medium text-xs tracking-wide">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative group"
                      onMouseEnter={() => setProductsDropdownOpen(true)}
                      onMouseLeave={() => setProductsDropdownOpen(false)}
                    >
                      <Link
                        href={link.href}
                        className={`px-3 py-2 rounded-md transition-colors flex items-center gap-1 ${
                          isActive
                            ? 'text-brand-gold font-semibold'
                            : 'text-amber-100/90 hover:text-brand-gold hover:bg-brand-primary/40'
                        }`}
                      >
                        {link.name}
                        <ChevronDown className="w-3 h-3 text-brand-gold" />
                      </Link>

                      {/* Dropdown Menu */}
                      {productsDropdownOpen && (
                        <div className="absolute top-full left-0 w-64 bg-brand-dark border border-brand-primary/60 rounded-md shadow-2xl py-2 z-50 animate-fadeIn">
                          {link.subItems?.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              className="block px-4 py-2.5 text-xs text-amber-100 hover:bg-brand-primary hover:text-brand-gold transition-colors"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-2.5 py-2 rounded-md transition-colors ${
                      isActive
                        ? 'text-brand-gold font-semibold'
                        : 'text-amber-100/90 hover:text-brand-gold hover:bg-brand-primary/40'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center gap-2">
              <Link
                href="/request-sample"
                className="flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold bg-brand-primary text-amber-100 hover:bg-brand-accent transition-colors border border-brand-gold/30"
              >
                <Package className="w-3.5 h-3.5 text-brand-gold" />
                <span>Request Sample</span>
              </Link>

              <Link
                href="/request-quote"
                className="flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold bg-brand-gold text-brand-dark hover:bg-brand-goldHover transition-colors shadow-sm"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request Quote</span>
              </Link>

              {user ? (
                <Link
                  href={user.role === 'buyer' ? '/buyer' : '/admin'}
                  className="flex items-center gap-1 px-3 py-2 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-brand-gold" />
                  <span>{user.fullName.split(' ')[0]}</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-amber-200 hover:text-white transition-colors"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Login</span>
                </Link>
              )}

              <Link
                href="/admin"
                className="p-2 text-amber-200/60 hover:text-brand-gold transition-colors"
                title="Admin Dashboard"
              >
                <Shield className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex xl:hidden items-center gap-2">
              <Link
                href="/request-quote"
                className="px-2.5 py-1.5 rounded text-xs font-semibold bg-brand-gold text-brand-dark"
              >
                Quote
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-amber-100 hover:text-white hover:bg-brand-primary focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-brand-dark border-b border-brand-primary/60 px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-sm font-medium text-amber-100 hover:text-brand-gold hover:bg-brand-primary/30 rounded"
                >
                  {link.name}
                </Link>
                {link.hasDropdown && (
                  <div className="pl-6 space-y-1">
                    {link.subItems?.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-1.5 text-xs text-amber-200/70 hover:text-brand-gold"
                      >
                        • {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-brand-primary/40 space-y-2">
              <Link
                href="/request-sample"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded bg-brand-primary text-amber-100 font-semibold text-xs border border-brand-gold/30"
              >
                <Package className="w-4 h-4 text-brand-gold" />
                Request Paid Sample
              </Link>
              <Link
                href="/request-quote"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded bg-brand-gold text-brand-dark font-semibold text-xs"
              >
                <FileText className="w-4 h-4" />
                Request Wholesale Quotation
              </Link>
              <div className="flex justify-between items-center pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 text-xs text-amber-200"
                >
                  <User className="w-4 h-4" /> Buyer Portal
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 text-xs text-brand-gold"
                >
                  <Shield className="w-4 h-4" /> Admin Panel
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
