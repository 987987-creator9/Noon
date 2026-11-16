'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FileText, CheckCircle2, Plus, Trash2, MessageSquare, Mail } from 'lucide-react';
import { getStoredProducts, getStoredSettings } from '@/lib/store';
import { Product, QuotationItem, BusinessSettings } from '@/types';

function RequestQuoteContent() {
  const searchParams = useSearchParams();
  const initialProductId = searchParams.get('productId') || '';
  const initialBatchId = searchParams.get('batchId') || '';

  const [settings, setSettings] = useState<BusinessSettings>(getStoredSettings());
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

  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    setSettings(getStoredSettings());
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

  const cleanWhatsapp = settings.whatsappNumber.replace(/[^0-9]/g, '');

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

  const generateText = () => {
    const itemSummary = items
      .map((it, i) => `${i + 1}. ${it.productName} (${it.sutaSize}) - ${it.quantityKg} KG`)
      .join('\n');

    return `WHOLESALE MAKHANA RFQ INQUIRY\n\nBuyer: ${formData.buyerName}\nCompany: ${formData.companyName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nDestination: ${formData.destinationPort || ''}, ${formData.country}\nTerms: ${formData.shippingTerms}\n\nRequested Products:\n${itemSummary}\n\nNotes: ${formData.adminNotes || 'None'}`;
  };

  const handleSendWhatsApp = () => {
    if (!formData.buyerName || !formData.companyName) {
      alert('Please fill in your name and company name.');
      return;
    }
    const text = generateText();
    window.open(`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setSubmittedMessage(text);
  };

  const handleSendEmail = () => {
    if (!formData.buyerName || !formData.companyName) {
      alert('Please fill in your name and company name.');
      return;
    }
    const text = generateText();
    const mailtoUrl = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(`Wholesale Makhana RFQ from ${formData.companyName}`)}&body=${encodeURIComponent(text)}`;
    window.location.href = mailtoUrl;
    setSubmittedMessage(text);
  };

  return (
    <>
      {submittedMessage ? (
        <div className="bg-white p-8 rounded-2xl border border-brand-gold shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-brand-dark">Wholesale RFQ Sent!</h2>
            <p className="text-xs text-gray-600">Your quotation request has been dispatched to our export desk.</p>
          </div>

          <div className="p-4 bg-brand-ivory rounded-xl border border-amber-900/10 text-xs text-left max-w-md mx-auto space-y-2 whitespace-pre-wrap">
            {submittedMessage}
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => setSubmittedMessage(null)}
              className="px-4 py-2 bg-brand-primary text-amber-100 text-xs font-semibold rounded"
            >
              Submit Another RFQ
            </button>
            <Link href="/" className="px-4 py-2 bg-brand-dark text-brand-gold text-xs font-semibold rounded">
              Back to Homepage →
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={(e) => e.preventDefault()} className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-sm space-y-6">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs font-bold">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="py-4 rounded bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Send RFQ via WhatsApp
            </button>

            <button
              type="button"
              onClick={handleSendEmail}
              className="py-4 rounded bg-brand-gold text-brand-dark hover:bg-brand-goldHover transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Send RFQ via Direct Email
            </button>
          </div>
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
          <FileText className="w-4 h-4 text-brand-gold" /> Direct B2B Wholesale RFQ
        </span>
        <h1 className="font-serif text-3xl font-bold text-brand-dark">
          Submit Wholesale Price Quotation Request
        </h1>
        <p className="text-gray-600 text-xs max-w-xl mx-auto leading-relaxed">
          Request official wholesale pricing, shipping charges, packaging costs, and lead times for container or bulk air shipments directly via WhatsApp or Email.
        </p>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-xs text-gray-500">Loading RFQ Form...</div>}>
        <RequestQuoteContent />
      </Suspense>
    </div>
  );
}
