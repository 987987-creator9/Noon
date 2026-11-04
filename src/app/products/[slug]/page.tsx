'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShieldCheck,
  CheckCircle2,
  Package,
  FileText,
  Download,
  MessageSquare,
  ArrowLeft,
  Sliders,
  Box,
  Check,
  Award
} from 'lucide-react';
import { getStoredProducts, getStoredSettings } from '@/lib/store';
import { Product, ProductBatch, BusinessSettings } from '@/types';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const [products, setProducts] = useState<Product[]>(getStoredProducts());
  const [settings, setSettings] = useState<BusinessSettings>(getStoredSettings());

  const product = products.find((p) => p.slug === params.slug);

  const [activeBatch, setActiveBatch] = useState<ProductBatch | null>(
    product && product.batches.length > 0 ? product.batches[0] : null
  );
  const [selectedImage, setSelectedImage] = useState<string>(
    product && product.images.length > 0 ? product.images[0] : ''
  );
  const [zoomStyle, setZoomStyle] = useState<{ display: string; transformOrigin?: string }>({ display: 'none' });

  useEffect(() => {
    setProducts(getStoredProducts());
    setSettings(getStoredSettings());
  }, []);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-serif font-bold text-brand-dark">Product Not Found</h1>
        <p className="text-gray-600 text-xs">The requested Makhana product or batch specification page does not exist.</p>
        <Link href="/products" className="inline-block px-4 py-2 bg-brand-dark text-amber-100 rounded text-xs">
          Back to Product Catalogue
        </Link>
      </div>
    );
  }

  const currentBatch = activeBatch || (product.batches.length > 0 ? product.batches[0] : null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      transformOrigin: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Back Link */}
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:text-brand-dark transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Makhana Showroom Catalogue
      </Link>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Col: Media Gallery & Zoom */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main Zoomable Image */}
          <div
            className="relative h-96 sm:h-[450px] bg-brand-dark rounded-2xl overflow-hidden border border-amber-900/10 shadow-lg cursor-crosshair group"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <Image
              src={selectedImage || product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-150 transition-transform duration-150"
              style={zoomStyle.display === 'block' ? { transformOrigin: zoomStyle.transformOrigin } : {}}
            />
            <div className="absolute top-4 left-4 bg-brand-dark/90 text-brand-gold text-xs font-bold px-3 py-1 rounded-full border border-brand-gold/40">
              Hover to Zoom 200%
            </div>
            {currentBatch && (
              <div className="absolute bottom-4 left-4 bg-black/85 text-white text-xs px-3 py-1.5 rounded-md backdrop-blur-sm">
                Batch Reference: <strong className="text-brand-gold">{currentBatch.batchNumber}</strong>
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                  selectedImage === img ? 'border-brand-gold shadow-md scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <Image src={img} alt={`Thumbnail ${i}`} fill className="object-cover" />
              </button>
            ))}
          </div>

          {/* Container Load Capacity Box */}
          <div className="bg-brand-ivory p-5 rounded-xl border border-amber-900/10 space-y-2 text-xs">
            <h4 className="font-serif font-bold text-brand-dark flex items-center gap-1.5">
              <Box className="w-4 h-4 text-brand-gold" /> Ocean Container Load Specifications:
            </h4>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-white rounded border border-gray-200">
                <span className="text-[10px] text-gray-500 uppercase font-bold block">20 FT FCL Payload</span>
                <span className="font-serif font-bold text-brand-primary text-sm">
                  {product.container20ftCapacityKg ? `${(product.container20ftCapacityKg / 1000).toFixed(1)} MT` : '3.0 Metric Tonnes'}
                </span>
                <span className="text-[10px] text-gray-500 block">~120 Bulk 25kg Bags</span>
              </div>
              <div className="p-3 bg-white rounded border border-gray-200">
                <span className="text-[10px] text-gray-500 uppercase font-bold block">40 FT High Cube FCL</span>
                <span className="font-serif font-bold text-brand-primary text-sm">
                  {product.container40ftHqCapacityKg ? `${(product.container40ftHqCapacityKg / 1000).toFixed(1)} MT` : '7.2 Metric Tonnes'}
                </span>
                <span className="text-[10px] text-gray-500 block">~290 Bulk 25kg Bags</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Product Details & Batch Inspector */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-brand-dark text-brand-gold text-xs font-bold px-3 py-1 rounded border border-brand-gold/40">
                {product.sutaSize}
              </span>
              <span
                className={`text-xs font-bold px-3 py-1 rounded ${
                  product.quality === 'Handpicked' ? 'bg-brand-gold text-brand-dark' : 'bg-brand-primary text-amber-100'
                }`}
              >
                {product.quality} Selection
              </span>
              <span className="text-xs text-gray-500 font-medium">Category: {product.category}</span>
            </div>

            <h1 className="font-serif text-3xl font-bold text-brand-dark">{product.name}</h1>
            <p className="text-sm font-medium text-brand-primary leading-snug">{product.tagline}</p>
          </div>

          <p className="text-xs text-gray-700 leading-relaxed border-t border-b border-gray-100 py-3">
            {product.description}
          </p>

          {/* BATCH SELECTOR SECTION */}
          {product.batches.length > 0 && (
            <div className="bg-brand-ivory p-4 rounded-xl border border-amber-900/10 space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-serif text-xs font-bold text-brand-dark uppercase tracking-wide flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-brand-gold" /> Select Harvest Batch Inspector:
                </span>
                <span className="text-[11px] text-gray-500 font-semibold">
                  {product.batches.length} Batch(es) In Stock
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.batches.map((batch) => {
                  const isSelected = currentBatch?.id === batch.id;
                  return (
                    <button
                      key={batch.id}
                      onClick={() => {
                        setActiveBatch(batch);
                        if (batch.images && batch.images[0]) setSelectedImage(batch.images[0]);
                      }}
                      className={`p-3 rounded-lg border text-left text-xs transition-all ${
                        isSelected
                          ? 'bg-brand-dark text-white border-brand-gold shadow-md'
                          : 'bg-white text-gray-800 border-gray-200 hover:border-brand-primary'
                      }`}
                    >
                      <div className="flex justify-between items-center font-bold mb-1">
                        <span>{batch.batchNumber}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                            batch.stockStatus === 'AVAILABLE'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {batch.stockStatus}
                        </span>
                      </div>
                      <div className="text-[10px] opacity-80">
                        MM Range: {batch.exactMmRange} | Moisture: {batch.moisturePct}%
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ACTIVE BATCH SPECIFICATIONS GRID */}
          {currentBatch && (
            <div className="bg-white p-5 rounded-xl border border-amber-900/10 space-y-4 shadow-sm">
              <h3 className="font-serif text-sm font-bold text-brand-dark flex items-center justify-between border-b border-gray-100 pb-2">
                <span>Verified Quality Specifications ({currentBatch.batchNumber})</span>
                <span className="text-xs text-brand-gold font-bold uppercase">Lab Certified Batch</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                <div className="bg-brand-light p-2.5 rounded">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Exact Size</span>
                  <span className="font-bold text-brand-dark">{currentBatch.exactMmRange}</span>
                </div>
                <div className="bg-brand-light p-2.5 rounded">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Moisture Content</span>
                  <span className="font-bold text-brand-primary">{currentBatch.moisturePct}%</span>
                </div>
                <div className="bg-brand-light p-2.5 rounded">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Max Broken</span>
                  <span className="font-bold text-brand-primary">{currentBatch.brokenPct}%</span>
                </div>
                <div className="bg-brand-light p-2.5 rounded">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Yellow Pop %</span>
                  <span className="font-bold text-brand-primary">{currentBatch.yellowPopPct ?? 1.0}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center text-xs pt-1">
                <div className="bg-white p-2 rounded border border-gray-200">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Hard Seed (Kanki)</span>
                  <span className="font-semibold text-gray-800">{currentBatch.hardSeedPct ?? 0.2}%</span>
                </div>
                <div className="bg-white p-2 rounded border border-gray-200">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Popping Expansion</span>
                  <span className="font-semibold text-gray-800">{currentBatch.poppingExpansionRatio ?? '1:14'}</span>
                </div>
                <div className="bg-white p-2 rounded border border-gray-200">
                  <span className="block text-[9px] text-gray-500 uppercase font-bold">Purity Specification</span>
                  <span className="font-semibold text-gray-800">{currentBatch.purityPct}%</span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-gray-600 pt-2 border-t border-gray-100">
                <div>Packaging Available: <strong>{currentBatch.packagingAvailable.join(', ')}</strong></div>
                <div>Minimum Order Quantity (MOQ): <strong>{product.minOrderQtyKg} kg</strong></div>
                {currentBatch.notes && (
                  <div className="text-brand-primary italic text-[11px] pt-1">Batch Note: {currentBatch.notes}</div>
                )}
              </div>
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="space-y-3 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href={`/request-sample?productId=${product.id}&batchId=${currentBatch?.id || ''}`}
                className="py-3.5 px-4 rounded-md bg-brand-primary text-amber-100 font-bold text-xs hover:bg-brand-dark transition-all shadow border border-brand-gold/30 flex items-center justify-center gap-2"
              >
                <Package className="w-4 h-4 text-brand-gold" />
                <span>Request Paid Sample</span>
              </Link>

              <Link
                href={`/request-quote?productId=${product.id}&batchId=${currentBatch?.id || ''}`}
                className="py-3.5 px-4 rounded-md bg-brand-gold text-brand-dark font-bold text-xs hover:bg-brand-goldHover transition-all shadow flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Request Wholesale Quote</span>
              </Link>
            </div>

            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hello, I am interested in wholesale order for batch ${currentBatch?.batchNumber || product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-md bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Inquire via Direct WhatsApp</span>
            </a>
          </div>

          <div className="p-3.5 bg-brand-light rounded-lg border border-brand-primary/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-brand-dark font-medium">
              <Download className="w-4 h-4 text-brand-primary" />
              <span>Download Technical Specification Sheet (PDF)</span>
            </div>
            <button
              onClick={() => alert(`Downloading Spec Sheet PDF for ${product.name} (${currentBatch?.batchNumber})...`)}
              className="px-3 py-1.5 rounded bg-brand-primary text-amber-100 font-bold text-[11px] hover:bg-brand-dark"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
