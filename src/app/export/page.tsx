'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Truck, ShieldCheck, FileText, ArrowRight } from 'lucide-react';

export default function ExportPage() {
  const ports = ['JNPT Nhava Sheva (Mumbai)', 'Kolkata Port (Syama Prasad Mookerjee)', 'Mundra Port (Gujarat)', 'IGI Airport Air Cargo (New Delhi)'];

  const tradeTerms = [
    { term: 'FOB (Free On Board)', desc: 'Supplier covers inland transport, export customs, and loading at Indian port.' },
    { term: 'CIF (Cost, Insurance & Freight)', desc: 'Supplier covers sea freight freight shipping & maritime insurance to your destination port.' },
    { term: 'CFR (Cost & Freight)', desc: 'Supplier handles sea transport to destination seaport without insurance.' },
    { term: 'EXW (Ex Works)', desc: 'Buyer arranges pickup directly from our Bihar processing warehouse facility.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="bg-brand-dark text-white rounded-2xl p-8 lg:p-12 shadow-xl border border-brand-gold/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-bold uppercase tracking-wider">
            <Globe className="w-4 h-4" /> Global Wholesale Logistics
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Export & Wholesale Supply Capabilities
          </h1>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            Delivering container-load quantities of raw Indian Fox Nuts to importers across North America, Middle East, Europe, Southeast Asia, and Australia.
          </p>
        </div>
      </div>

      {/* Trade Terms & Ports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white p-8 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-brand-dark flex items-center gap-2">
            <Truck className="w-5 h-5 text-brand-gold" /> Supported Incoterms & Trade Terms
          </h2>
          <div className="space-y-3 text-xs">
            {tradeTerms.map((t, idx) => (
              <div key={idx} className="p-3 bg-brand-ivory rounded border border-amber-900/10">
                <span className="font-bold text-brand-dark block text-sm">{t.term}</span>
                <span className="text-gray-600">{t.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-8 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-brand-dark flex items-center gap-2">
            <Globe className="w-5 h-5 text-brand-gold" /> Primary Indian Export Departure Ports
          </h2>
          <ul className="space-y-3 text-xs">
            {ports.map((port, idx) => (
              <li key={idx} className="p-3 bg-brand-light rounded border border-brand-primary/20 font-medium text-brand-dark flex items-center justify-between">
                <span>{port}</span>
                <span className="text-[10px] bg-brand-primary text-amber-100 px-2 py-0.5 rounded uppercase">Container Export</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          href="/request-quote"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-md bg-brand-gold text-brand-dark font-bold text-sm hover:bg-brand-goldHover transition-colors shadow-lg"
        >
          <FileText className="w-4 h-4" />
          <span>Submit Wholesale Export RFQ</span>
        </Link>
      </div>
    </div>
  );
}
