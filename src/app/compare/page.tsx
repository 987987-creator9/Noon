'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sliders, Package, FileText, Check, ArrowRight, X } from 'lucide-react';
import { getStoredProducts } from '@/lib/store';
import { Product } from '@/types';

export default function ComparePage() {
  const [products, setProducts] = useState<Product[]>([]);

  // Default initial selected product IDs (up to 3)
  const [slot1, setSlot1] = useState<string>('');
  const [slot2, setSlot2] = useState<string>('');
  const [slot3, setSlot3] = useState<string>('');

  useEffect(() => {
    const loaded = getStoredProducts();
    setProducts(loaded);
    if (loaded.length >= 3) {
      setSlot1(loaded[0].id);
      setSlot2(loaded[1].id);
      setSlot3(loaded[2].id);
    } else if (loaded.length === 2) {
      setSlot1(loaded[0].id);
      setSlot2(loaded[1].id);
    } else if (loaded.length === 1) {
      setSlot1(loaded[0].id);
    }
  }, []);

  const prod1 = products.find((p) => p.id === slot1);
  const prod2 = products.find((p) => p.id === slot2);
  const prod3 = products.find((p) => p.id === slot3);

  const comparedList = [prod1, prod2, prod3].filter(Boolean) as Product[];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Page Title */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-gold uppercase tracking-widest flex items-center justify-center gap-1.5">
          <Sliders className="w-4 h-4 text-brand-gold" /> Interactive Buyer Inspector
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">
          Explore & Compare Our Makhana Sizes
        </h1>
        <p className="text-gray-600 text-sm">
          Select up to 3 Suta sizes, mixed compositions, or handpicked batches to inspect side-by-side specifications, size measurements (mm), and moisture specs.
        </p>
      </div>

      {/* Selectors Bar */}
      <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-brand-dark mb-1.5">Select Product 1:</label>
          <select
            value={slot1}
            onChange={(e) => setSlot1(e.target.value)}
            className="w-full p-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-primary"
          >
            <option value="">-- Choose Product --</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sutaSize} - {p.quality})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-dark mb-1.5">Select Product 2:</label>
          <select
            value={slot2}
            onChange={(e) => setSlot2(e.target.value)}
            className="w-full p-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-primary"
          >
            <option value="">-- Choose Product --</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sutaSize} - {p.quality})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-brand-dark mb-1.5">Select Product 3:</label>
          <select
            value={slot3}
            onChange={(e) => setSlot3(e.target.value)}
            className="w-full p-2.5 rounded border border-gray-300 text-xs focus:outline-none focus:border-brand-primary"
          >
            <option value="">-- Choose Product --</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sutaSize} - {p.quality})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      {comparedList.length > 0 ? (
        <div className="bg-white rounded-xl border border-amber-900/10 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-dark text-white font-serif">
                <th className="p-4 w-1/4 min-w-[150px] border-b border-brand-primary">Attributes</th>
                {comparedList.map((prod) => (
                  <th key={prod.id} className="p-4 border-b border-brand-primary min-w-[220px]">
                    <div className="space-y-1">
                      <span className="text-brand-gold text-[10px] font-sans font-bold uppercase block">
                        {prod.sutaSize} • {prod.quality}
                      </span>
                      <span className="text-base font-bold text-white block">{prod.name}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* Product Photo */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Product Photo</td>
                {comparedList.map((prod) => (
                  <td key={prod.id} className="p-4">
                    <div className="relative h-36 w-full rounded-lg overflow-hidden border border-gray-200">
                      <Image
                        src={prod.images[0] || 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=400&q=80'}
                        alt={prod.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </td>
                ))}
              </tr>

              {/* Suta Size & MM Range */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Size Measurement (mm)</td>
                {comparedList.map((prod) => {
                  const b = prod.batches[0];
                  return (
                    <td key={prod.id} className="p-4 font-bold text-brand-primary text-sm">
                      {b ? b.exactMmRange : prod.sutaSize}
                    </td>
                  );
                })}
              </tr>

              {/* Category */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Category</td>
                {comparedList.map((prod) => (
                  <td key={prod.id} className="p-4">
                    <span className="px-2 py-1 rounded bg-brand-light text-brand-dark font-semibold text-[11px]">
                      {prod.category}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Quality Selection */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Quality Selection</td>
                {comparedList.map((prod) => (
                  <td key={prod.id} className="p-4 font-semibold text-gray-800">
                    {prod.quality}
                  </td>
                ))}
              </tr>

              {/* Moisture Content % */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Moisture Content (%)</td>
                {comparedList.map((prod) => {
                  const b = prod.batches[0];
                  return (
                    <td key={prod.id} className="p-4 font-bold text-brand-primary">
                      {b ? `${b.moisturePct}%` : '8.0% Max'}
                    </td>
                  );
                })}
              </tr>

              {/* Max Broken % */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Max Broken (%)</td>
                {comparedList.map((prod) => {
                  const b = prod.batches[0];
                  return (
                    <td key={prod.id} className="p-4 font-semibold text-gray-800">
                      {b ? `${b.brokenPct}%` : '3.0% Max'}
                    </td>
                  );
                })}
              </tr>

              {/* Purity Specification */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Purity Spec (%)</td>
                {comparedList.map((prod) => {
                  const b = prod.batches[0];
                  return (
                    <td key={prod.id} className="p-4 font-semibold text-gray-800">
                      {b ? `${b.purityPct}%` : '99.0%'}
                    </td>
                  );
                })}
              </tr>

              {/* Minimum Order Quantity */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Minimum Order (MOQ)</td>
                {comparedList.map((prod) => (
                  <td key={prod.id} className="p-4 font-semibold text-gray-800">
                    {prod.minOrderQtyKg} kg
                  </td>
                ))}
              </tr>

              {/* Target Recommended Use */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Primary Industry Application</td>
                {comparedList.map((prod) => (
                  <td key={prod.id} className="p-4 text-gray-600 leading-relaxed text-[11px]">
                    {prod.tagline}
                  </td>
                ))}
              </tr>

              {/* Action Buttons */}
              <tr>
                <td className="p-4 font-bold text-gray-700 bg-brand-ivory">Actions</td>
                {comparedList.map((prod) => (
                  <td key={prod.id} className="p-4 space-y-2">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="block text-center py-2 px-3 rounded bg-brand-dark text-amber-100 font-bold text-[11px] hover:bg-brand-primary"
                    >
                      Inspect Batches →
                    </Link>
                    <Link
                      href={`/request-sample?productId=${prod.id}`}
                      className="block text-center py-1.5 px-3 rounded bg-brand-gold text-brand-dark font-bold text-[11px] hover:bg-brand-goldHover"
                    >
                      Request Sample
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-xl border">
          Please select at least one product to begin comparing.
        </div>
      )}
    </div>
  );
}
