'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Globe, ShieldCheck, ArrowRight, MessageSquare } from 'lucide-react';
import { BusinessSettings } from '@/types';

interface FooterProps {
  settings: BusinessSettings;
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-brand-dark text-amber-100/90 pt-16 pb-8 border-t-4 border-brand-gold no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand & Origin */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center font-serif text-brand-dark font-bold text-xl">
                M
              </div>
              <span className="font-serif text-2xl font-bold text-amber-50">
                {settings.brandName}
              </span>
            </div>
            <p className="text-xs text-amber-200/80 leading-relaxed">
              {settings.companyTagline}
            </p>
            <div className="p-3 bg-brand-primary/40 rounded border border-brand-primary/60 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-brand-gold font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Indian Origin Processor</span>
              </div>
              <p className="text-[11px] text-amber-200/70">
                Direct export sourcing from Bihar’s primary Makhana growing belt (Mithila Region).
              </p>
            </div>
          </div>

          {/* Col 2: Showroom Categories */}
          <div>
            <h3 className="font-serif text-lg text-white font-semibold mb-4 pb-2 border-b border-brand-primary/50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span> Product Categories
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/products?category=REGULAR" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Regular Makhana (3 Suta to 7 Suta)
                </Link>
              </li>
              <li>
                <Link href="/products?category=MIXED" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Mixed Size & Batch Selections
                </Link>
              </li>
              <li>
                <Link href="/products?category=HANDPICKED" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Triple-Sorted Handpicked Quality
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Size & Grade Comparison Tool
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Visual Inspection Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Export & Logistics */}
          <div>
            <h3 className="font-serif text-lg text-white font-semibold mb-4 pb-2 border-b border-brand-primary/50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span> Export & Wholesale
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/packaging" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> 10kg, 25kg, 50kg & Custom Packaging
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Quality Control & Moisture Testing
                </Link>
              </li>
              <li>
                <Link href="/export" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> International Shipping Terms (FOB/CIF)
                </Link>
              </li>
              <li>
                <Link href="/request-sample" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Request Paid Evaluation Sample
                </Link>
              </li>
              <li>
                <Link href="/request-quote" className="hover:text-brand-gold transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-brand-gold" /> Submit Wholesale RFQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Business Contact & Export Headquarters */}
          <div className="space-y-3">
            <h3 className="font-serif text-lg text-white font-semibold mb-4 pb-2 border-b border-brand-primary/50 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span> Contact Exporter
            </h3>
            <div className="space-y-2.5 text-xs text-amber-200/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{settings.officeAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href={`tel:${settings.contactPhone}`} className="hover:text-white">
                  {settings.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href={`mailto:${settings.contactEmail}`} className="hover:text-white">
                  {settings.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Origin Hub: {settings.businessOrigin}</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full mt-3 py-2 px-4 rounded bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs transition-colors shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              Direct WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Bottom copyright & admin access */}
        <div className="pt-8 border-t border-brand-primary/40 flex flex-col md:flex-row justify-between items-center text-xs text-amber-200/60 gap-4">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved. B2B International Export Showroom.</p>
          <div className="flex items-center gap-6">
            <Link href="/buyer" className="hover:text-brand-gold">Buyer Portal</Link>
            <Link href="/admin" className="hover:text-brand-gold flex items-center gap-1 text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" /> Admin Dashboard
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
