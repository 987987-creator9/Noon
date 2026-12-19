'use client';

import React from 'react';
import Link from 'next/link';
import { Package, CheckCircle2, ArrowRight, ShieldCheck, FileText } from 'lucide-react';

export default function PackagingPage() {
  const options = [
    {
      title: '10 kg Carton Box Packaging',
      weight: '10 kg Net Weight',
      material: 'Food-grade PP bag or carton with inner LDPE liner',
      dimensions: 'Confirmed in quotation',
      use: 'Ideal for sample shipments, air freight orders, and small retail distributors.',
      customization: 'Brand sticker placement or outer box printing available.',
    },
    {
      title: '20 kg / 25 kg PP Bulk Export Bags',
      weight: '20 kg / 25 kg Net Weight',
      material: 'PP woven bag with food-grade inner LDPE liner',
      dimensions: 'Confirmed in quotation',
      use: 'Standard bulk export format for sea container loads. Palletised and strapped where required.',
      customization: 'Custom outer mark printing, palletization & shrink-wrap bundling.',
    },
    {
      title: 'Custom Private-Label Retail Pouches',
      weight: '100g, 250g, 500g Custom Sizes',
      material: 'Stand-up pouches, on request',
      dimensions: 'Customized based on retail unit size',
      use: 'Private-label pouches on request, subject to minimum quantity and buyer artwork.',
      customization: 'Full custom gravure printing, barcode integration, artwork assistance.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="bg-brand-dark text-white rounded-2xl p-8 lg:p-12 shadow-xl border border-brand-gold/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-bold uppercase tracking-wider">
            <Package className="w-4 h-4" /> Export Bulk & Retail Packaging
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Packaging Solutions & Private Labeling
          </h1>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            Engineered to maintain crunch, prevent moisture absorption, and protect Fox Nuts during extended maritime export shipping.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {options.map((opt, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-amber-900/10 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h3 className="font-serif text-xl font-bold text-brand-dark">{opt.title}</h3>
                <span className="bg-brand-light text-brand-primary text-xs font-bold px-3 py-1 rounded">
                  {opt.weight}
                </span>
              </div>

              <div className="space-y-2 text-xs text-gray-700">
                <div><strong>Material Spec:</strong> {opt.material}</div>
                <div><strong>Dimensions:</strong> {opt.dimensions}</div>
                <div><strong>Recommended Use:</strong> {opt.use}</div>
                <div><strong>Customization Options:</strong> {opt.customization}</div>
              </div>
            </div>

            <Link
              href={`/request-quote?packaging=${encodeURIComponent(opt.title)}`}
              className="block w-full text-center py-2.5 rounded bg-brand-primary text-amber-100 font-semibold text-xs hover:bg-brand-dark transition-colors"
            >
              Inquire About {opt.title} →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
