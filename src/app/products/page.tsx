'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Search, Package, FileText, Layers } from 'lucide-react';
import { getStoredProducts, getStoredSettings } from '@/lib/store';
import { CategoryType, SutaSize, Product, BusinessSettings } from '@/types';

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as CategoryType | null;

  const [products, setProducts] = useState<Product[]>(getStoredProducts());
  const [settings, setSettings] = useState<BusinessSettings>(getStoredSettings());

  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'ALL'>(initialCategory || 'ALL');
  const [selectedSuta, setSelectedSuta] = useState<SutaSize | 'ALL'>('ALL');
  const [selectedQuality, setSelectedQuality] = useState<'ALL' | 'Regular' | 'Handpicked'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setProducts(getStoredProducts());
    setSettings(getStoredSettings());
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedCategory !== 'ALL' && product.category !== selectedCategory) return false;
      if (selectedSuta !== 'ALL' && product.sutaSize !== selectedSuta) return false;
      if (selectedQuality !== 'ALL' && product.quality !== selectedQuality) return false;

      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesSuta = product.sutaSize.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesSuta) return false;
      }
      return true;
    });
  }, [products, selectedCategory, selectedSuta, selectedQuality, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Suta size, batch, or grade (e.g. 5 Suta, Handpicked)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-md border border-gray-300 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="md:col-span-7 flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-2 rounded text-xs font-semibold transition-colors ${
                selectedCategory === 'ALL'
                  ? 'bg-brand-dark text-brand-gold'
                  : 'bg-brand-light text-brand-dark hover:bg-brand-primary/20'
              }`}
            >
              All Categories ({products.length})
            </button>
            <button
              onClick={() => setSelectedCategory('REGULAR')}
              className={`px-3 py-2 rounded text-xs font-semibold transition-colors ${
                selectedCategory === 'REGULAR'
                  ? 'bg-brand-dark text-brand-gold'
                  : 'bg-brand-light text-brand-dark hover:bg-brand-primary/20'
              }`}
            >
              Cat A: Regular (3-7 Suta)
            </button>
            <button
              onClick={() => setSelectedCategory('MIXED')}
              className={`px-3 py-2 rounded text-xs font-semibold transition-colors ${
                selectedCategory === 'MIXED'
                  ? 'bg-brand-dark text-brand-gold'
                  : 'bg-brand-light text-brand-dark hover:bg-brand-primary/20'
              }`}
            >
              Cat B: Mixed Sizes
            </button>
            <button
              onClick={() => setSelectedCategory('HANDPICKED')}
              className={`px-3 py-2 rounded text-xs font-semibold transition-colors ${
                selectedCategory === 'HANDPICKED'
                  ? 'bg-brand-dark text-brand-gold'
                  : 'bg-brand-light text-brand-dark hover:bg-brand-primary/20'
              }`}
            >
              Cat C: Handpicked
            </button>
          </div>
        </div>

        {/* Secondary Sub-filters */}
        <div className="pt-4 border-t border-gray-100 flex items-center gap-6 text-xs flex-wrap">
          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-700">Filter by Suta:</span>
            {(['ALL', '3 Suta', '4 Suta', '5 Suta', '6 Suta', '7 Suta', 'Mixed'] as const).map((suta) => (
              <button
                key={suta}
                onClick={() => setSelectedSuta(suta)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  selectedSuta === suta
                    ? 'bg-brand-gold text-brand-dark font-bold'
                    : 'text-gray-600 hover:text-brand-primary'
                }`}
              >
                {suta}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-gray-700">Quality Grade:</span>
            {(['ALL', 'Regular', 'Handpicked'] as const).map((q) => (
              <button
                key={q}
                onClick={() => setSelectedQuality(q)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                  selectedQuality === q
                    ? 'bg-brand-primary text-amber-100 font-bold'
                    : 'text-gray-600 hover:text-brand-primary'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => {
          const primaryBatch = product.batches[0];

          return (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-900/10 hover:border-brand-gold hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Product Card Image & Badges */}
              <div>
                <div className="relative h-56 bg-brand-dark">
                  <Image
                    src={product.images[0] || 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-95"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-brand-dark/90 text-brand-gold text-[10px] font-bold px-2.5 py-1 rounded border border-brand-gold/40 uppercase">
                      {product.sutaSize}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded uppercase ${
                        product.quality === 'Handpicked'
                          ? 'bg-brand-gold text-brand-dark'
                          : 'bg-brand-primary text-amber-100'
                      }`}
                    >
                      {product.quality}
                    </span>
                  </div>

                  {primaryBatch && (
                    <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span>Batch: {primaryBatch.batchNumber}</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">
                      Category: {product.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2 leading-relaxed">
                      {product.tagline}
                    </p>
                  </div>

                  {/* Batch Metrics Grid */}
                  {primaryBatch && (
                    <div className="bg-brand-ivory p-3 rounded-lg border border-amber-900/10 grid grid-cols-3 gap-2 text-center text-xs">
                      <div>
                        <span className="block text-[10px] text-gray-500 uppercase">Moisture (max)</span>
                        <span className="font-bold text-brand-primary">{primaryBatch.moisturePct}%</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-500 uppercase">Broken</span>
                        <span className="font-bold text-brand-primary">{primaryBatch.brokenPct}%</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-gray-500 uppercase">Purity</span>
                        <span className="font-bold text-brand-primary">{primaryBatch.purityPct}%</span>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-xs text-gray-500 border-t border-gray-100 pt-3">
                    <span>Min Order: <strong>{product.minOrderQtyKg} kg</strong></span>
                    <span className="text-brand-primary font-semibold">Quote-Driven Pricing</span>
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="p-6 pt-0 space-y-2">
                <Link
                  href={`/products/${product.slug}`}
                  className="block w-full text-center py-2.5 rounded bg-brand-primary text-amber-100 font-semibold text-xs hover:bg-brand-dark transition-colors"
                >
                  Inspect Product & Batches →
                </Link>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/request-sample?productId=${product.id}`}
                    className="text-center py-2 rounded bg-brand-ivoryDark text-brand-dark font-medium text-xs hover:bg-brand-gold transition-colors flex items-center justify-center gap-1"
                  >
                    <Package className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Sample</span>
                  </Link>
                  <Link
                    href={`/request-quote?productId=${product.id}`}
                    className="text-center py-2 rounded bg-brand-ivoryDark text-brand-dark font-medium text-xs hover:bg-brand-gold transition-colors flex items-center justify-center gap-1"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Quote</span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="bg-white p-12 text-center rounded-xl border border-amber-900/10 space-y-3">
          <p className="text-gray-500 text-sm">No products found matching your current filter criteria.</p>
          <button
            onClick={() => {
              setSelectedCategory('ALL');
              setSelectedSuta('ALL');
              setSelectedQuality('ALL');
              setSearchQuery('');
            }}
            className="px-4 py-2 bg-brand-dark text-amber-100 text-xs font-semibold rounded hover:bg-brand-primary transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Page Header */}
      <div className="bg-brand-dark text-white rounded-2xl p-8 lg:p-12 shadow-xl border border-brand-gold/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4" /> B2B Export Product Showroom
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Digital Makhana Catalogue
          </h1>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            Inspect raw Fox Nuts categorized by Regular machine-graded Suta sizes, Mixed harvest compositions, and AAA Handpicked selections. All prices are delivered via official wholesale quotation.
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-xs text-gray-500">Loading Makhana Catalogue...</div>}>
        <ProductsContent />
      </Suspense>
    </div>
  );
}
