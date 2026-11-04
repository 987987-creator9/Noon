'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Package,
  FileText,
  Layers,
  Settings,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Sliders,
  DollarSign,
  Save,
  Image as ImageIcon
} from 'lucide-react';
import {
  getStoredSettings,
  saveStoredSettings,
  getStoredProducts,
  saveStoredProducts,
  getStoredSamples,
  saveStoredSamples,
  getStoredQuotes,
  saveStoredQuotes,
  getStoredMedia,
  saveStoredMedia,
} from '@/lib/store';
import { BusinessSettings, Product, ProductBatch, SampleRequest, WholesaleQuotation, MediaItem, SutaSize, CategoryType, QualitySelection } from '@/types';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'PRODUCTS' | 'BATCHES' | 'RFQS' | 'SAMPLES' | 'MEDIA' | 'SETTINGS'>('OVERVIEW');

  const [settings, setSettings] = useState<BusinessSettings>(getStoredSettings());
  const [products, setProducts] = useState<Product[]>(getStoredProducts());
  const [samples, setSamples] = useState<SampleRequest[]>(getStoredSamples());
  const [quotes, setQuotes] = useState<WholesaleQuotation[]>(getStoredQuotes());
  const [media, setMedia] = useState<MediaItem[]>(getStoredMedia());

  // Edit states
  const [editingSettings, setEditingSettings] = useState<BusinessSettings>(getStoredSettings());
  const [selectedQuote, setSelectedQuote] = useState<WholesaleQuotation | null>(null);
  const [quotePriceInputs, setQuotePriceInputs] = useState<{ [key: string]: number }>({});
  const [quoteShippingCharge, setQuoteShippingCharge] = useState<number>(1200);

  // New Product Modal / Form
  const [newProductForm, setNewProductForm] = useState<{
    name: string;
    category: CategoryType;
    sutaSize: SutaSize;
    quality: QualitySelection;
    tagline: string;
    description: string;
    minOrderQtyKg: number;
    exactMmRange: string;
    moisturePct: number;
    brokenPct: number;
  }>({
    name: '',
    category: 'REGULAR',
    sutaSize: '5 Suta',
    quality: 'Regular',
    tagline: '',
    description: '',
    minOrderQtyKg: 500,
    exactMmRange: '14.0 mm - 16.0 mm',
    moisturePct: 8.0,
    brokenPct: 3.0,
  });

  const [showProductModal, setShowProductModal] = useState(false);

  useEffect(() => {
    setSettings(getStoredSettings());
    setEditingSettings(getStoredSettings());
    setProducts(getStoredProducts());
    setSamples(getStoredSamples());
    setQuotes(getStoredQuotes());
    setMedia(getStoredMedia());
  }, []);

  // Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveStoredSettings(editingSettings);
    setSettings(editingSettings);
    alert('Business & CMS Settings updated successfully!');
  };

  // Add Product
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = newProductForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const prodId = `prod-${Date.now()}`;
    const batchId = `batch-${Date.now()}`;

    const newBatch: ProductBatch = {
      id: batchId,
      batchNumber: `BATCH-2025-${newProductForm.sutaSize.replace(/[^0-9]/g, '')}S-${Math.floor(Math.random() * 90 + 10)}`,
      productId: prodId,
      sutaSize: newProductForm.sutaSize,
      quality: newProductForm.quality,
      moisturePct: Number(newProductForm.moisturePct),
      brokenPct: Number(newProductForm.brokenPct),
      purityPct: 99.0,
      exactMmRange: newProductForm.exactMmRange,
      availableQtyKg: 10000,
      stockStatus: 'AVAILABLE',
      packagingAvailable: ['10 kg', '25 kg', '50 kg'],
      dateAdded: new Date().toISOString().split('T')[0],
    };

    const newProd: Product = {
      id: prodId,
      slug,
      name: newProductForm.name,
      category: newProductForm.category,
      sutaSize: newProductForm.sutaSize,
      quality: newProductForm.quality,
      tagline: newProductForm.tagline,
      description: newProductForm.description,
      images: ['https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=800&q=80'],
      minOrderQtyKg: Number(newProductForm.minOrderQtyKg),
      sampleAvailable: true,
      batches: [newBatch],
      isFeatured: true,
    };

    const updated = [newProd, ...products];
    saveStoredProducts(updated);
    setProducts(updated);
    setShowProductModal(false);
    alert('New Product & Harvest Batch created successfully!');
  };

  // Update Sample Request Status & Charges
  const handleUpdateSample = (sampleId: string, status: SampleRequest['status'], sampleCharge?: number, shippingCharge?: number) => {
    const updated = samples.map((s) => {
      if (s.id === sampleId) {
        const sc = sampleCharge ?? s.sampleCharge ?? 25;
        const sh = shippingCharge ?? s.shippingCharge ?? 45;
        return {
          ...s,
          status,
          sampleCharge: sc,
          shippingCharge: sh,
          totalCharge: sc + sh,
          trackingNumber: status === 'DISPATCHED' ? `DHL-${Math.floor(1000000000 + Math.random() * 9000000000)}` : s.trackingNumber,
        };
      }
      return s;
    });

    saveStoredSamples(updated);
    setSamples(updated);
  };

  // Finalize Quote Pricing
  const handleFinalizeQuote = (quoteId: string) => {
    const updated = quotes.map((q) => {
      if (q.id === quoteId) {
        const updatedItems = q.items.map((item, idx) => {
          const price = quotePriceInputs[`${q.id}-${idx}`] || item.adminPricePerKg || 12.50;
          return {
            ...item,
            adminPricePerKg: price,
            subtotal: price * item.quantityKg,
          };
        });

        const subtotalSum = updatedItems.reduce((acc, curr) => acc + (curr.subtotal || 0), 0);
        const grandTotal = subtotalSum + quoteShippingCharge + 400; // 400 packaging

        return {
          ...q,
          items: updatedItems,
          shippingCharge: quoteShippingCharge,
          packagingCharge: 400,
          totalAmount: grandTotal,
          status: 'SENT' as const,
        };
      }
      return q;
    });

    saveStoredQuotes(updated);
    setQuotes(updated);
    setSelectedQuote(null);
    alert('Wholesale Quotation prepared and sent to buyer!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Header */}
      <div className="bg-brand-dark text-white p-6 rounded-2xl border border-brand-gold/40 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-white">Admin Master Control Panel</h1>
            <p className="text-xs text-amber-100/80">
              Manage Products, Harvest Batches, Paid Samples, Wholesale RFQs, and Business Branding Settings
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowProductModal(true)}
            className="px-3.5 py-2 bg-brand-gold text-brand-dark text-xs font-bold rounded hover:bg-brand-goldHover flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Product / Batch
          </button>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-gray-200 pb-2">
        {[
          { key: 'OVERVIEW', label: 'Overview Analytics' },
          { key: 'PRODUCTS', label: `Products (${products.length})` },
          { key: 'BATCHES', label: 'Harvest Batches' },
          { key: 'RFQS', label: `Wholesale RFQs (${quotes.length})` },
          { key: 'SAMPLES', label: `Sample Requests (${samples.length})` },
          { key: 'MEDIA', label: `Media Library (${media.length})` },
          { key: 'SETTINGS', label: 'Business & CMS Settings' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2 rounded font-semibold text-xs transition-colors shrink-0 ${
              activeTab === tab.key
                ? 'bg-brand-dark text-brand-gold shadow'
                : 'bg-white text-gray-700 hover:bg-brand-light border border-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Active RFQs</span>
              <span className="font-serif text-3xl font-bold text-brand-dark block">{quotes.length}</span>
              <span className="text-[10px] text-emerald-600 font-semibold">Pending Sales Quotes</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Sample Requests</span>
              <span className="font-serif text-3xl font-bold text-brand-dark block">{samples.length}</span>
              <span className="text-[10px] text-brand-primary font-semibold">Air Express Courier</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Total Products</span>
              <span className="font-serif text-3xl font-bold text-brand-dark block">{products.length}</span>
              <span className="text-[10px] text-gray-500">3 Suta to 7 Suta</span>
            </div>
            <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-2">
              <span className="text-xs font-bold text-gray-500 uppercase">Active Harvest Batches</span>
              <span className="font-serif text-3xl font-bold text-brand-dark block">
                {products.reduce((acc, p) => acc + p.batches.length, 0)}
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold">Quality Verified</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
            <h3 className="font-serif text-lg font-bold text-brand-dark">Recent Inquiries & RFQs</h3>
            <div className="space-y-3">
              {quotes.slice(0, 3).map((q) => (
                <div key={q.id} className="p-4 bg-brand-ivory rounded-lg border border-amber-900/10 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-serif font-bold text-brand-dark text-sm block">{q.quoteNumber}</span>
                    <span className="text-gray-600">{q.companyName} ({q.country}) • {q.items.length} Product(s)</span>
                  </div>
                  <button
                    onClick={() => { setSelectedQuote(q); setActiveTab('RFQS'); }}
                    className="px-3 py-1 bg-brand-dark text-brand-gold rounded font-bold text-[11px]"
                  >
                    Process Pricing →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS */}
      {activeTab === 'PRODUCTS' && (
        <div className="bg-white rounded-xl border border-amber-900/10 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-dark text-white font-serif">
                <th className="p-3">Product Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Suta Size</th>
                <th className="p-3">Quality</th>
                <th className="p-3">MOQ (KG)</th>
                <th className="p-3">Batches</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="p-3 font-bold text-brand-dark">{p.name}</td>
                  <td className="p-3 font-semibold text-gray-700">{p.category}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded bg-brand-light font-bold">{p.sutaSize}</span></td>
                  <td className="p-3">{p.quality}</td>
                  <td className="p-3 font-bold">{p.minOrderQtyKg} kg</td>
                  <td className="p-3">{p.batches.length} Batch(es)</td>
                  <td className="p-3 text-right space-x-2">
                    <Link href={`/products/${p.slug}`} className="text-brand-primary font-bold hover:underline">
                      View Inspection Page
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: RFQS */}
      {activeTab === 'RFQS' && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-amber-900/10 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-brand-dark text-white font-serif">
                  <th className="p-3">RFQ Reference</th>
                  <th className="p-3">Buyer / Company</th>
                  <th className="p-3">Country</th>
                  <th className="p-3">Items Count</th>
                  <th className="p-3">Total Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {quotes.map((q) => (
                  <tr key={q.id}>
                    <td className="p-3 font-serif font-bold text-brand-dark">{q.quoteNumber}</td>
                    <td className="p-3"><strong>{q.buyerName}</strong> ({q.companyName})</td>
                    <td className="p-3">{q.country}</td>
                    <td className="p-3 font-bold">{q.items.length} Product(s)</td>
                    <td className="p-3 font-bold text-brand-primary">
                      {q.totalAmount ? `$${q.totalAmount.toLocaleString()}` : 'Pending Quote'}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                        {q.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => setSelectedQuote(q)}
                        className="px-3 py-1 bg-brand-gold text-brand-dark rounded font-bold hover:bg-brand-goldHover"
                      >
                        Prepare Pricing & PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing Calculation Drawer */}
          {selectedQuote && (
            <div className="bg-brand-ivory p-6 rounded-2xl border-2 border-brand-gold shadow-xl space-y-4">
              <div className="flex justify-between items-center border-b border-amber-900/10 pb-3">
                <h3 className="font-serif text-lg font-bold text-brand-dark">
                  Prepare Price Quote for {selectedQuote.quoteNumber} ({selectedQuote.companyName})
                </h3>
                <button onClick={() => setSelectedQuote(null)} className="text-xs font-bold text-gray-500">
                  Close
                </button>
              </div>

              <div className="space-y-3 text-xs">
                {selectedQuote.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-white rounded border grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-5 font-bold text-brand-dark">
                      {item.productName} ({item.sutaSize})
                    </div>
                    <div className="sm:col-span-3">Qty: {item.quantityKg} kg</div>
                    <div className="sm:col-span-4 flex items-center gap-2">
                      <label className="font-bold">Price / KG ($):</label>
                      <input
                        type="number"
                        step={0.10}
                        defaultValue={item.adminPricePerKg || 12.50}
                        onChange={(e) => setQuotePriceInputs({ ...quotePriceInputs, [`${selectedQuote.id}-${idx}`]: Number(e.target.value) })}
                        className="w-24 p-1.5 rounded border border-gray-300 font-bold"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Sea Shipping & Freight Charge ($):</label>
                  <input
                    type="number"
                    value={quoteShippingCharge}
                    onChange={(e) => setQuoteShippingCharge(Number(e.target.value))}
                    className="w-full p-2 rounded border border-gray-300"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Palletized Export Packaging Charge ($):</label>
                  <input type="number" readOnly value={400} className="w-full p-2 rounded border border-gray-200 bg-gray-100" />
                </div>
              </div>

              <button
                onClick={() => handleFinalizeQuote(selectedQuote.id)}
                className="w-full py-3 rounded bg-brand-dark text-brand-gold font-bold text-xs hover:bg-brand-primary shadow"
              >
                Finalize Quotation & Send To Buyer Dashboard
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: SAMPLES */}
      {activeTab === 'SAMPLES' && (
        <div className="bg-white rounded-xl border border-amber-900/10 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-brand-dark text-white font-serif">
                <th className="p-3">Request #</th>
                <th className="p-3">Buyer Name</th>
                <th className="p-3">Company</th>
                <th className="p-3">Country</th>
                <th className="p-3">Product</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {samples.map((s) => (
                <tr key={s.id}>
                  <td className="p-3 font-serif font-bold text-brand-dark">{s.requestNumber}</td>
                  <td className="p-3">{s.buyerName}</td>
                  <td className="p-3">{s.companyName}</td>
                  <td className="p-3">{s.country}</td>
                  <td className="p-3"><strong>{s.productName}</strong> ({s.sampleQtyKg}kg)</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                      {s.status}
                    </span>
                  </td>
                  <td className="p-3 text-right space-x-1">
                    <button
                      onClick={() => handleUpdateSample(s.id, 'APPROVED')}
                      className="px-2 py-1 bg-emerald-700 text-white rounded text-[10px] font-bold"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleUpdateSample(s.id, 'DISPATCHED')}
                      className="px-2 py-1 bg-brand-primary text-white rounded text-[10px] font-bold"
                    >
                      Dispatch
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 7: SETTINGS */}
      {activeTab === 'SETTINGS' && (
        <form onSubmit={handleSaveSettings} className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-sm space-y-6 text-xs">
          <h2 className="font-serif text-lg font-bold text-brand-dark border-b border-gray-100 pb-3">
            Configurable Brand & Business Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Brand / Company Name *</label>
              <input
                type="text"
                required
                value={editingSettings.brandName}
                onChange={(e) => setEditingSettings({ ...editingSettings, brandName: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Company Tagline</label>
              <input
                type="text"
                value={editingSettings.companyTagline}
                onChange={(e) => setEditingSettings({ ...editingSettings, companyTagline: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-bold mb-1">Contact Phone *</label>
              <input
                type="text"
                required
                value={editingSettings.contactPhone}
                onChange={(e) => setEditingSettings({ ...editingSettings, contactPhone: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">WhatsApp Number *</label>
              <input
                type="text"
                required
                value={editingSettings.whatsappNumber}
                onChange={(e) => setEditingSettings({ ...editingSettings, whatsappNumber: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Business Email *</label>
              <input
                type="email"
                required
                value={editingSettings.contactEmail}
                onChange={(e) => setEditingSettings({ ...editingSettings, contactEmail: e.target.value })}
                className="w-full p-2.5 rounded border border-gray-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">Office / Export Headquarters Address</label>
            <textarea
              rows={2}
              value={editingSettings.officeAddress}
              onChange={(e) => setEditingSettings({ ...editingSettings, officeAddress: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300"
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">Homepage Hero Headline</label>
            <input
              type="text"
              value={editingSettings.heroHeadline}
              onChange={(e) => setEditingSettings({ ...editingSettings, heroHeadline: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">Company About Us Description</label>
            <textarea
              rows={3}
              value={editingSettings.aboutText}
              onChange={(e) => setEditingSettings({ ...editingSettings, aboutText: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded bg-brand-dark text-brand-gold font-bold hover:bg-brand-primary transition-colors shadow"
          >
            Save Brand & Business Settings
          </button>
        </form>
      )}

      {/* CREATE PRODUCT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProduct}
            className="max-w-2xl w-full bg-white text-gray-900 rounded-2xl p-8 border-4 border-brand-gold space-y-4 max-h-[90vh] overflow-y-auto text-xs"
          >
            <div className="flex justify-between items-center border-b pb-3">
              <h2 className="font-serif text-lg font-bold text-brand-dark">Create New Makhana Product & Harvest Batch</h2>
              <button type="button" onClick={() => setShowProductModal(false)} className="font-bold text-gray-500">
                ✕
              </button>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Product Title *</label>
              <input
                type="text"
                required
                value={newProductForm.name}
                onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                placeholder="e.g. 5 Suta Regular Gourmet Makhana"
                className="w-full p-2 rounded border border-gray-300"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Category *</label>
                <select
                  value={newProductForm.category}
                  onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value as CategoryType })}
                  className="w-full p-2 rounded border border-gray-300"
                >
                  <option value="REGULAR">REGULAR</option>
                  <option value="MIXED">MIXED</option>
                  <option value="HANDPICKED">HANDPICKED</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Suta Size *</label>
                <select
                  value={newProductForm.sutaSize}
                  onChange={(e) => setNewProductForm({ ...newProductForm, sutaSize: e.target.value as SutaSize })}
                  className="w-full p-2 rounded border border-gray-300"
                >
                  <option value="3 Suta">3 Suta</option>
                  <option value="4 Suta">4 Suta</option>
                  <option value="5 Suta">5 Suta</option>
                  <option value="6 Suta">6 Suta</option>
                  <option value="7 Suta">7 Suta</option>
                  <option value="Mixed">Mixed</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Quality Grade *</label>
                <select
                  value={newProductForm.quality}
                  onChange={(e) => setNewProductForm({ ...newProductForm, quality: e.target.value as QualitySelection })}
                  className="w-full p-2 rounded border border-gray-300"
                >
                  <option value="Regular">Regular</option>
                  <option value="Handpicked">Handpicked</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Product Tagline</label>
              <input
                type="text"
                value={newProductForm.tagline}
                onChange={(e) => setNewProductForm({ ...newProductForm, tagline: e.target.value })}
                placeholder="e.g. Premium 14-16mm pops with full white body."
                className="w-full p-2 rounded border border-gray-300"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Full Description</label>
              <textarea
                rows={3}
                value={newProductForm.description}
                onChange={(e) => setNewProductForm({ ...newProductForm, description: e.target.value })}
                placeholder="Product characteristics, harvest origin notes..."
                className="w-full p-2 rounded border border-gray-300"
              ></textarea>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Exact MM Range</label>
                <input
                  type="text"
                  value={newProductForm.exactMmRange}
                  onChange={(e) => setNewProductForm({ ...newProductForm, exactMmRange: e.target.value })}
                  className="w-full p-2 rounded border border-gray-300"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Moisture (%)</label>
                <input
                  type="number"
                  step={0.1}
                  value={newProductForm.moisturePct}
                  onChange={(e) => setNewProductForm({ ...newProductForm, moisturePct: Number(e.target.value) })}
                  className="w-full p-2 rounded border border-gray-300"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Max Broken (%)</label>
                <input
                  type="number"
                  step={0.1}
                  value={newProductForm.brokenPct}
                  onChange={(e) => setNewProductForm({ ...newProductForm, brokenPct: Number(e.target.value) })}
                  className="w-full p-2 rounded border border-gray-300"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded bg-brand-gold text-brand-dark font-bold hover:bg-brand-goldHover shadow"
            >
              Save & Publish Product Batch
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
