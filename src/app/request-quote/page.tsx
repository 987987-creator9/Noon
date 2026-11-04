'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FileText, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { getStoredProducts, getStoredQuotes, saveStoredQuotes } from '@/lib/store';
import { Product, WholesaleQuotation, QuotationItem } from '@/types';

function RequestQuoteContent() {
  const searchParams = useSearchParams();
  const initialProductId = searchParams.get('productId') || '';
  const initialBatchId = searchParams.get('batchId') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [items, setItems] = useState<QuotationItem[]>([]);

  const [formData, setFormData] = useState({
    buyerName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    businessType: 'Distributor / Wholesaler',
    destinationPort: '',
    shippingTerms: 'CIF Destination Port',
    adminNotes: '',
  });

  const [submittedQuote, setSubmittedQuote] = useState<WholesaleQuotation | null>(null);

  useEffect(() => {
    const loaded = getStoredProducts();
    setProducts(loaded);

    if (loaded.length > 0) {
      const p = loaded.find((prod) => prod.id === initialProductId) || loaded[0];
      setItems([
        {
          productId: p.id,
          productName: p.name,
          sutaSize: p.sutaSize,
          quality: p.quality,
          batchId: initialBatchId || p.batches[0]?.id,
          quantityKg: 1000,
        },
      ]);
    }
  }, []);

  const addItem = () => {
    if (products.length === 0) return;
    const p = products[0];
    setItems([
      ...items,
      {
        productId: p.id,
        productName: p.name,
        sutaSize: p.sutaSize,
        quality: p.quality,
        batchId: p.batches[0]?.id,
        quantityKg: 1000,
      },
    ]);
  };

  const removeItem = (idx: number) => {
    setItems(items.filter((_, i) => i !== idx));
  };

  const updateItem = (idx: number, field: keyof QuotationItem, val: any) => {
    const updated = [...items];
    if (field === 'productId') {
      const p = products.find((prod) => prod.id === val);
      if (p) {
        updated[idx] = {
          ...updated[idx],
          productId: p.id,
          productName: p.name,
          sutaSize: p.sutaSize,
          quality: p.quality,
          batchId: p.batches[0]?.id,
        };
      }
    } else {
      updated[idx] = { ...updated[idx], [field]: val };
    }
    setItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      alert('Please add at least one product item to your RFQ.');
      return;
    }

    const quoteNumber = `RFQ-2025-${Math.floor(1000 + Math.random() * 9000)}`;

    const newQuote: WholesaleQuotation = {
      id: `rfq-${Date.now()}`,
      quoteNumber,
      buyerName: formData.buyerName,
      companyName: formData.companyName,
      email: formData.email,
      phone: formData.phone,
      country: formData.country,
      businessType: formData.businessType,
      destinationPort: formData.destinationPort,
      shippingTerms: formData.shippingTerms,
      items,
      currency: 'USD',
      adminNotes: formData.adminNotes,
      status: 'NEW',
      createdAt: new Date().toISOString(),
    };

    const existing = getStoredQuotes();
    saveStoredQuotes([newQuote, ...existing]);
    setSubmittedQuote(newQuote);
  };

  return (
    <>
      {submittedQuote ? (
        <div className="bg-white p-8 rounded-2xl border border-brand-gold shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-brand-dark">Wholesale RFQ Received!</h2>
            <p className="text-xs text-gray-600">Your quotation reference number is:</p>
            <div className="inline-block px-4 py-2 rounded bg-brand-dark text-brand-gold font-serif font-bold text-lg">
              {submittedQuote.quoteNumber}
            </div>
          </div>

          <div className="p-4 bg-brand-ivory rounded-xl border border-amber-900/10 text-xs text-left max-w-md mx-auto space-y-2">
            <div>Company: <strong>{submittedQuote.companyName}</strong></div>
            <div>Destination Port: <strong>{submittedQuote.destinationPort || 'Not specified'}, {submittedQuote.country}</strong></div>
            <div>Requested Items: <strong>{submittedQuote.items.length} Product(s)</strong></div>
            <div>Status: <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">NEW (PENDING PRICING)</span></div>
          </div>

          <p className="text-xs text-gray-500">
            Our export sales desk will calculate bulk pricing and issue a downloadable PDF quotation to <strong>{submittedQuote.email}</strong> within 24 hours.
          </p>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => setSubmittedQuote(null)}
              className="px-4 py-2 bg-brand-primary text-amber-100 text-xs font-semibold rounded"
            >
              Submit Another RFQ
            </button>
            <Link href="/buyer" className="px-4 py-2 bg-brand-dark text-brand-gold text-xs font-semibold rounded">
              Track in Buyer Portal →
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-sm space-y-6">
          {/* RFQ Items List */}
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h2 className="font-serif text-lg font-bold text-brand-dark">1. Select Makhana Products & Quantities</h2>
              <button
                type="button"
                onClick={addItem}
                className="flex items-center gap-1 text-xs font-semibold text-brand-primary hover:text-brand-dark"
              >
                <Plus className="w-4 h-4 text-brand-gold" /> Add Product Item
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => (
                <div key={idx} className="p-4 bg-brand-ivory rounded-xl border border-amber-900/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs">
                  <div className="sm:col-span-6">
                    <label className="block text-gray-700 font-bold mb-1">Product *</label>
                    <select
                      value={item.productId}
                      onChange={(e) => updateItem(idx, 'productId', e.target.value)}
                      className="w-full p-2 rounded border border-gray-300"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.sutaSize} - {p.quality})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label className="block text-gray-700 font-bold mb-1">Quantity (KG) *</label>
                    <input
                      type="number"
                      min={100}
                      step={50}
                      value={item.quantityKg}
                      onChange={(e) => updateItem(idx, 'quantityKg', Number(e.target.value))}
                      className="w-full p-2 rounded border border-gray-300"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2 text-right pt-4 sm:pt-0">
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        className="p-2 text-red-600 hover:text-red-800"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buyer & Destination Details */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <h2 className="font-serif text-lg font-bold text-brand-dark">2. Buyer & Destination Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.buyerName}
                  onChange={(e) => setFormData({ ...formData, buyerName: e.target.value })}
                  placeholder="John Smith"
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-1">Company / Organization *</label>
                <input
                  type="text"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="NutriFoods Import Inc."
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Business Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@nutrifoods.com"
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-1">Phone / WhatsApp *</label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+1 555 019 2831"
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Country of Destination *</label>
                <input
                  type="text"
                  required
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="United States, UAE, Singapore..."
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-1">Destination Port (If known)</label>
                <input
                  type="text"
                  value={formData.destinationPort}
                  onChange={(e) => setFormData({ ...formData, destinationPort: e.target.value })}
                  placeholder="Port of Los Angeles, Jebel Ali..."
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-1">Preferred Shipping Term</label>
                <select
                  value={formData.shippingTerms}
                  onChange={(e) => setFormData({ ...formData, shippingTerms: e.target.value })}
                  className="w-full p-2.5 rounded border border-gray-300"
                >
                  <option value="FOB Indian Port">FOB Indian Departure Port</option>
                  <option value="CIF Destination Port">CIF Destination Port</option>
                  <option value="CFR Destination Port">CFR Destination Port</option>
                  <option value="EXW Warehouse Bihar">EXW Processing Facility</option>
                </select>
              </div>
            </div>

            <div className="text-xs">
              <label className="block text-gray-700 font-bold mb-1">Additional Specifications / Private Label Packaging</label>
              <textarea
                rows={3}
                value={formData.adminNotes}
                onChange={(e) => setFormData({ ...formData, adminNotes: e.target.value })}
                placeholder="Mention target price ideas, required certifications, or special pouch packaging requirements..."
                className="w-full p-2.5 rounded border border-gray-300"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded bg-brand-gold text-brand-dark font-bold text-xs hover:bg-brand-goldHover transition-colors shadow-lg"
          >
            Submit Wholesale RFQ Form
          </button>
        </form>
      )}
    </>
  );
}

export default function RequestQuotePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-brand-gold uppercase tracking-widest flex items-center justify-center gap-1.5">
          <FileText className="w-4 h-4 text-brand-gold" /> B2B Request For Quotation (RFQ)
        </span>
        <h1 className="font-serif text-3xl font-bold text-brand-dark">
          Submit Wholesale Price Quotation Request
        </h1>
        <p className="text-gray-600 text-xs max-w-xl mx-auto leading-relaxed">
          Request official wholesale pricing, shipping charges, packaging costs, and lead times for container or bulk air shipments.
        </p>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-xs text-gray-500">Loading RFQ Form...</div>}>
        <RequestQuoteContent />
      </Suspense>
    </div>
  );
}
