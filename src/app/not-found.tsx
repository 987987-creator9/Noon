'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Home, Package } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="w-20 h-20 rounded-full bg-brand-gold/20 text-brand-gold border-2 border-brand-gold flex items-center justify-center mx-auto font-serif font-bold text-3xl">
        404
      </div>

      <div className="space-y-2">
        <h1 className="font-serif text-3xl font-bold text-brand-dark">Page Not Found</h1>
        <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
          The requested Makhana specification page or resource URL does not exist or has been relocated.
        </p>
      </div>

      <div className="flex justify-center items-center gap-4 pt-4">
        <Link
          href="/"
          className="px-6 py-3 bg-brand-dark text-brand-gold font-bold text-xs rounded hover:bg-brand-primary transition-colors flex items-center gap-2 shadow"
        >
          <Home className="w-4 h-4" /> Return to Homepage
        </Link>
        <Link
          href="/products"
          className="px-6 py-3 bg-brand-gold text-brand-dark font-bold text-xs rounded hover:bg-brand-goldHover transition-colors flex items-center gap-2 shadow"
        >
          <Package className="w-4 h-4" /> Inspect Makhana Catalogue
        </Link>
      </div>
    </div>
  );
}
