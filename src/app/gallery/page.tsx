'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ZoomIn, Play, Filter } from 'lucide-react';
import { getStoredMedia } from '@/lib/store';
import { MediaItem } from '@/types';

export default function GalleryPage() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  useEffect(() => {
    setMediaItems(getStoredMedia());
  }, []);

  const categories = ['ALL', 'Overview', 'Close-Up', 'Grading', 'Handpicked', 'Packaging', 'Warehouse', 'Processing'];

  const filteredMedia = mediaItems.filter((item) => {
    if (selectedCategory === 'ALL') return true;
    return item.category === selectedCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
          Visual Media Inspection
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">
          Authentic Makhana Processing & Stock Gallery
        </h1>
        <p className="text-gray-600 text-sm">
          High-resolution photography and video verification of our processing facility, grading decks, and ready export stock.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-brand-dark text-brand-gold shadow'
                : 'bg-white text-gray-700 hover:bg-brand-light border border-gray-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMedia.map((item) => (
          <div
            key={item.id}
            onClick={() => setLightboxItem(item)}
            className="group relative h-64 bg-brand-dark rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl border border-amber-900/10 transition-all duration-300"
          >
            <Image
              src={item.url}
              alt={item.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

            <div className="absolute top-3 left-3 bg-brand-dark/80 text-brand-gold text-[10px] font-bold px-2 py-0.5 rounded border border-brand-gold/40">
              {item.category}
            </div>

            <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
              <span className="font-serif text-sm font-bold block truncate">{item.title}</span>
              {item.caption && <p className="text-[10px] text-amber-100/80 truncate">{item.caption}</p>}
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center shadow-lg">
                <ZoomIn className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxItem(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full bg-brand-dark rounded-2xl overflow-hidden border border-brand-gold/40 shadow-2xl space-y-4">
            <div className="relative h-96 sm:h-[500px]">
              <Image
                src={lightboxItem.url}
                alt={lightboxItem.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-6 text-white space-y-2 border-t border-brand-primary/50">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-xl font-bold text-brand-gold">{lightboxItem.title}</h3>
                <span className="bg-brand-primary text-amber-100 text-xs font-bold px-3 py-1 rounded">
                  {lightboxItem.category}
                </span>
              </div>
              {lightboxItem.caption && (
                <p className="text-xs text-amber-100/80 leading-relaxed">{lightboxItem.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
