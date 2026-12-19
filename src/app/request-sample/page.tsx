'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Package, CheckCircle2, MessageSquare, Mail } from 'lucide-react';
import { getStoredProducts, getStoredSettings } from '@/lib/store';
import { Product, BusinessSettings } from '@/types';

function RequestSampleContent() {
  const searchParams = useSearchParams();
  const preselectedProductId = searchParams.get('productId') || '';
  const preselectedBatchId = searchParams.get('batchId') || '';

  const [settings, setSettings] = useState<BusinessSettings>(getStoredSettings());
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>(preselectedProductId);
  const [selectedBatchId, setSelectedBatchId] = useState<string>(preselectedBatchId);

  const [formData, setFormData] = useState({
    buyerName: '',
    companyName: '',
    email: '',
    phone: '',
    country: '',
    deliveryAddress: '',
    sampleQty: '200g',
    packagingPreference: 'Vacuum Sealed Sample Pouches',
    additionalNotes: '',
  });

  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  useEffect(() => {
    setSettings(getStoredSettings());
    const loaded = getStoredProducts();
    setProducts(loaded);
    if (!selectedProductId && loaded.length > 0) {
      setSelectedProductId(loaded[0].id);
    }
  }, []);

  const activeProduct = products.find((p) => p.id === selectedProductId) || products[0];
  const activeBatch = activeProduct?.batches.find((b) => b.id === selectedBatchId) || activeProduct?.batches[0];
  const cleanWhatsapp = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const generateText = () => {
    return `PAID SAMPLE EVALUATION REQUEST\n\nBuyer: ${formData.buyerName}\nCompany: ${formData.companyName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCountry: ${formData.country}\nDelivery Address: ${formData.deliveryAddress}\n\nProduct: ${activeProduct?.name || ''} (${activeProduct?.sutaSize || ''} - ${activeProduct?.quality || ''})\nBatch Ref: ${activeBatch?.batchNumber || 'Standard Batch'}\nSample Qty: ${formData.sampleQty} per grade\nPackaging: ${formData.packagingPreference}\nNotes: ${formData.additionalNotes || 'None'}`;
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
    const mailtoUrl = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(`Sample Evaluation Request from ${formData.companyName}`)}&body=${encodeURIComponent(text)}`;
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
            <h2 className="font-serif text-2xl font-bold text-brand-dark">Sample Request Dispatched!</h2>
            <p className="text-xs text-gray-600">Your evaluation request has been generated and sent to our export team.</p>
          </div>

          <div className="p-4 bg-brand-ivory rounded-xl border border-amber-900/10 text-xs text-left max-w-md mx-auto space-y-2 whitespace-pre-wrap">
            {submittedMessage}
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => setSubmittedMessage(null)}
              className="px-4 py-2 bg-brand-primary text-amber-100 text-xs font-semibold rounded"
            >
              Submit Another Request
            </button>
            <Link href="/" className="px-4 py-2 bg-brand-dark text-brand-gold text-xs font-semibold rounded">
              Back to Homepage →
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={(e) => e.preventDefault()} className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-sm space-y-6">
          <h2 className="font-serif text-lg font-bold text-brand-dark border-b border-gray-100 pb-3">
            Sample Product & Delivery Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {/* Select Product */}
            <div>
              <label className="block text-gray-700 font-bold mb-1">Select Product *</label>
              <select
                value={selectedProductId}
                onChange={(e) => {
                  setSelectedProductId(e.target.value);
                  const p = products.find((prod) => prod.id === e.target.value);
                  if (p && p.batches.length > 0) setSelectedBatchId(p.batches[0].id);
                }}
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
                required
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.sutaSize} - {p.quality})
                  </option>
                ))}
              </select>
            </div>

            {/* Select Batch */}
            <div>
              <label className="block text-gray-700 font-bold mb-1">Select Harvest Batch *</label>
              <select
                value={selectedBatchId}
                onChange={(e) => setSelectedBatchId(e.target.value)}
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              >
                {activeProduct?.batches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.batchNumber} (Moisture: max {b.moisturePct}%, MM: {b.exactMmRange})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Sample Quantity per Grade *</label>
              <select
                value={formData.sampleQty}
                onChange={(e) => setFormData({ ...formData, sampleQty: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              >
                <option value="200g">200g Sample (Standard)</option>
                <option value="500g">500g Sample</option>
                <option value="1kg">1 kg Sample</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Packaging Preference</label>
              <select
                value={formData.packagingPreference}
                onChange={(e) => setFormData({ ...formData, packagingPreference: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              >
                <option value="Vacuum Sealed Sample Pouches">Vacuum Sealed Sample Pouches</option>
                <option value="Corrugated Box Outer">Corrugated Box Outer</option>
                <option value="Retail Pouch Sample">Retail Pouch Sample</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Country of Delivery *</label>
              <input
                type="text"
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder="United States, UAE, UK, etc."
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          {/* Buyer Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={formData.buyerName}
                onChange={(e) => setFormData({ ...formData, buyerName: e.target.value })}
                placeholder="Jane Smith"
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Company Name *</label>
              <input
                type="text"
                required
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="Apex Foods LLC"
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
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
                placeholder="jane@apexfoods.com"
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-1">Phone Number / WhatsApp *</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 415 555 0199"
                className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block text-gray-700 font-bold mb-1">Full Delivery Address *</label>
            <textarea
              rows={2}
              required
              value={formData.deliveryAddress}
              onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
              placeholder="Street address, city, state/province, postal code..."
              className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs font-bold">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="py-4 rounded bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              Request Sample via WhatsApp
            </button>

            <button
              type="button"
              onClick={handleSendEmail}
              className="py-4 rounded bg-brand-gold text-brand-dark hover:bg-brand-goldHover transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" />
              Request Sample via Email
            </button>
          </div>
        </form>
      )}
    </>
  );
}

export default function RequestSamplePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Title */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-brand-gold uppercase tracking-widest flex items-center justify-center gap-1.5">
          <Package className="w-4 h-4 text-brand-gold" /> Paid Sample Evaluation Facility
        </span>
        <h1 className="font-serif text-3xl font-bold text-brand-dark">
          Request Actual Makhana Batch Samples
        </h1>
        <p className="text-gray-600 text-xs max-w-xl mx-auto leading-relaxed">
          Evaluate size uniformity, moisture, and crispness prior to container bulk purchases. Dispatched directly via DHL / FedEx air express.
        </p>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-xs text-gray-500">Loading Sample Form...</div>}>
        <RequestSampleContent />
      </Suspense>
    </div>
  );
}
