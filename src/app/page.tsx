'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Package,
  FileText,
  ArrowRight,
  ChevronDown,
  Globe,
  Sliders,
  BadgeCheck,
  Box,
  MessageSquare,
  Mail,
  Building2
} from 'lucide-react';
import { getStoredSettings, getStoredProducts, getStoredMedia } from '@/lib/store';
import { BusinessSettings, Product, MediaItem } from '@/types';

export default function HomePage() {
  const [settings, setSettings] = useState<BusinessSettings>(getStoredSettings());
  const [products, setProducts] = useState<Product[]>(getStoredProducts());
  const [media, setMedia] = useState<MediaItem[]>(getStoredMedia());
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Container Load Estimator State
  const [estimatorSuta, setEstimatorSuta] = useState<string>('5 Suta');
  const [estimatorContainer, setEstimatorContainer] = useState<'20FT' | '40FTHQ'>('40FTHQ');

  // Quick Inquiry Form State
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryCompany, setInquiryCompany] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryCountry, setInquiryCountry] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');

  useEffect(() => {
    setSettings(getStoredSettings());
    setProducts(getStoredProducts());
    setMedia(getStoredMedia());
  }, []);

  const cleanWhatsapp = settings.whatsappNumber.replace(/[^0-9]/g, '');

  const handleInquirySubmit = (method: 'whatsapp' | 'email') => {
    if (!inquiryName || !inquiryCompany) {
      alert('Please fill in your name and company name.');
      return;
    }

    const textMsg = `Hello Royal Makhana Export Desk,\n\nName: ${inquiryName}\nCompany: ${inquiryCompany}\nEmail: ${inquiryEmail}\nCountry: ${inquiryCountry}\nRequirement: ${inquiryMessage || 'Wholesale Makhana Quote Request'}`;

    if (method === 'whatsapp') {
      const url = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(textMsg)}`;
      window.open(url, '_blank');
    } else {
      const mailtoUrl = `mailto:${settings.contactEmail}?subject=${encodeURIComponent(`Export Inquiry from ${inquiryCompany}`)}&body=${encodeURIComponent(textMsg)}`;
      window.location.href = mailtoUrl;
    }
  };

  const sutaScale = [
    { size: '3 Suta', mm: '9.0 - 11.0 mm', use: 'Milling, Powder, Extruded Snacks', density: 'High Density' },
    { size: '4 Suta', mm: '12.0 - 13.5 mm', use: 'Standard Commercial Retail Pouches', density: 'Standard Density' },
    { size: '5 Suta', mm: '14.0 - 16.0 mm', use: 'Gourmet Roasted Snack Lines', density: 'High Expansion' },
    { size: '6 Suta', mm: '16.0 - 18.0 mm', use: 'Jumbo Premium Supermarket Packs', density: 'Voluminous Pop' },
    { size: '7 Suta', mm: '18.0 - 22.0 mm', use: 'Super Jumbo King Luxury Gifting', density: 'Top 2% Harvest' },
  ];

  const faqs = [
    {
      q: 'What does "Suta" mean in Makhana sizing?',
      a: 'Suta is the traditional Indian unit of measurement used in agricultural grading for Fox Nuts (Makhana). 1 Suta equals 1/8th of an inch (approx 3.17mm). Therefore, 3 Suta is ~9-11mm, 4 Suta is ~12-13.5mm, 5 Suta is ~14-16mm, 6 Suta is ~16-18mm, and 7 Suta is ~18mm+ super jumbo king size.',
    },
    {
      q: 'Why is Fox Nut container load capacity lower than other dense nuts?',
      a: 'Raw popped Makhana is an exceptionally lightweight, highly expanded botanical pop. A 40ft High Cube container typically holds between 6.0 to 7.8 Metric Tonnes (depending on Suta size density), compared to 20+ Tonnes for dense cashew nuts.',
    },
    {
      q: 'Can international buyers request paid samples before placing a bulk order?',
      a: 'Yes! We provide paid sample packages (1kg to 5kg) featuring actual batch samples. Sample charges and international express courier air freight charges are calculated upon submission.',
    },
    {
      q: 'Why are public wholesale prices not displayed on product pages?',
      a: 'Makhana is a seasonal commodity influenced by current harvest batch compositions, international shipping freight rates, destination port requirements, and ordered quantities. We provide formal personalized quotations upon RFQ submission.',
    },
    {
      q: 'What packaging options are available for bulk export orders?',
      a: 'We offer 10 kg vacuum boxes, 25 kg bulk poly bags, 50 kg outer protective jute/PP bags, as well as customized private-label retail pouching for international brands.',
    },
  ];

  return (
    <div className="space-y-20 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] bg-brand-darker text-white flex items-center justify-center overflow-hidden border-b-2 border-brand-gold/40">
        {/* Background Overlay Image */}
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src="/images/WhatsApp Image 2026-11-16 at 12.39.26.jpeg"
            alt="Raw Indian Makhana Fox Nuts background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-darker via-brand-dark/95 to-brand-primary/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center lg:text-left grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-gold/15 border border-brand-gold/50 text-brand-gold text-xs font-bold uppercase tracking-widest shadow-gold-glow">
              <BadgeCheck className="w-4 h-4 text-brand-gold" />
              100% Pure Indian Fox Nuts (Euryale Ferox) Export Showroom
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              {settings.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-amber-100/90 leading-relaxed max-w-2xl font-sans">
              {settings.heroSubheadline}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <Link
                href="/products"
                className="w-full sm:w-auto px-8 py-4 rounded-md bg-brand-gold text-brand-dark font-bold text-sm hover:bg-brand-goldHover transition-all shadow-xl flex items-center justify-center gap-2 group"
              >
                <span>Inspect Makhana Catalogue</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={`https://wa.me/${cleanWhatsapp}?text=Hello, I would like to request a wholesale Makhana export quotation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Inquiry</span>
              </a>

              <Link
                href="/request-sample"
                className="w-full sm:w-auto px-6 py-4 text-amber-200 hover:text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Package className="w-4 h-4 text-brand-gold" />
                <span>Request Sample</span>
              </Link>
            </div>

            {/* Live Ticker Bar */}
            <div className="pt-8 border-t border-brand-primary/60 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              <div>
                <span className="block font-serif text-2xl font-bold text-brand-gold">3 - 7 Suta</span>
                <span className="text-[11px] text-amber-200/70 uppercase tracking-wider font-semibold">Precision Machine Sizing</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-brand-gold">0.0%</span>
                <span className="text-[11px] text-amber-200/70 uppercase tracking-wider font-semibold">Moisture Spec</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-brand-gold">Mithila</span>
                <span className="text-[11px] text-amber-200/70 uppercase tracking-wider font-semibold">Bihar Primary Origin</span>
              </div>
              <div>
                <span className="block font-serif text-2xl font-bold text-brand-gold">Container</span>
                <span className="text-[11px] text-amber-200/70 uppercase tracking-wider font-semibold">20ft & 40ft HQ Sea Freight</span>
              </div>
            </div>
          </div>

          {/* Hero Card Visual */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md bg-brand-ivoryDark p-5 rounded-2xl shadow-2xl border-2 border-brand-gold/50 text-brand-dark">
              <div className="relative h-64 rounded-xl overflow-hidden mb-4 border border-brand-dark/20">
                <Image
                  src="/images/WhatsApp Image 2026-11-16 at 12.39.275.jpeg"
                  alt="High quality raw Makhana batch sample"
                  fill
                  className="object-cover"
                />
                <div className="absolute top-3 left-3 bg-brand-dark/95 text-brand-gold text-xs font-bold px-3 py-1 rounded-full border border-brand-gold/50">
                  Export Batch Inspection Ready
                </div>
              </div>

              <div className="space-y-3 p-1">
                <div className="flex justify-between items-center border-b border-amber-900/10 pb-2">
                  <span className="font-serif font-bold text-base text-brand-dark">5 Suta Regular Grade</span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded">In Stock</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center text-xs">
                  <div className="bg-white p-2 rounded border border-amber-900/10">
                    <span className="block text-gray-500 text-[9px] uppercase font-bold">Moisture</span>
                    <span className="font-bold text-brand-primary">0.0%</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-amber-900/10">
                    <span className="block text-gray-500 text-[9px] uppercase font-bold">Broken</span>
                    <span className="font-bold text-brand-primary">0.45%</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-amber-900/10">
                    <span className="block text-gray-500 text-[9px] uppercase font-bold">Purity</span>
                    <span className="font-bold text-brand-primary">99.4%</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-amber-900/10">
                    <span className="block text-gray-500 text-[9px] uppercase font-bold">Yellow %</span>
                    <span className="font-bold text-brand-primary">1.0%</span>
                  </div>
                </div>

                <Link
                  href="/products/5-suta-regular-makhana"
                  className="block w-full text-center py-2.5 rounded bg-brand-primary text-amber-100 font-semibold text-xs hover:bg-brand-dark transition-colors shadow"
                >
                  View Actual Batch Inspection Specs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SUTA SIZING & MM CONVERSION SCALE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Sliders className="w-4 h-4 text-brand-gold" /> Technical Sizing Scale
          </span>
          <h2 className="font-serif text-3xl font-bold text-brand-dark">
            Precision Suta Sizing & Millimeter Conversion Table
          </h2>
          <p className="text-gray-600 text-xs leading-relaxed">
            Makhana sizing is classified in traditional "Suta" decks (1 Suta = 1/8 inch ~ 3.17mm). Machine-sorted decks ensure accurate size ranges for specific food industry applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {sutaScale.map((scale, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-amber-900/10 shadow-sm space-y-3 hover:border-brand-gold transition-colors flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-brand-light text-brand-primary font-serif font-bold text-base flex items-center justify-center mb-3">
                  {scale.size.split(' ')[0]}
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-dark">{scale.size}</h3>
                <span className="inline-block px-2.5 py-0.5 rounded bg-brand-gold/15 text-brand-dark font-bold text-xs mt-1">
                  {scale.mm}
                </span>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">{scale.use}</p>
              </div>
              <span className="text-[10px] text-brand-primary font-bold uppercase tracking-wider block border-t pt-2">
                {scale.density}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHOLESALE CONTAINER ESTIMATOR */}
      <section className="bg-brand-cream py-16 border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-widest flex items-center gap-1.5">
                <Box className="w-4 h-4 text-brand-gold" /> Container Load Planner
              </span>
              <h2 className="font-serif text-3xl font-bold text-brand-dark">
                Wholesale Sea Freight Container Capacity Estimator
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                Because raw Fox Nuts possess high volumetric expansion, container payload is determined by bulk volume density rather than weight limits.
              </p>

              <div className="p-4 bg-white rounded-xl border border-amber-900/10 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-brand-dark mb-1">Select Suta Size:</label>
                    <select
                      value={estimatorSuta}
                      onChange={(e) => setEstimatorSuta(e.target.value)}
                      className="w-full p-2 rounded border border-gray-300 font-medium"
                    >
                      <option value="3 Suta">3 Suta (9-11mm)</option>
                      <option value="4 Suta">4 Suta (12-13.5mm)</option>
                      <option value="5 Suta">5 Suta (14-16mm)</option>
                      <option value="6 Suta">6 Suta (16-18mm)</option>
                      <option value="7 Suta">7 Suta (18-22mm)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-brand-dark mb-1">Container Type:</label>
                    <select
                      value={estimatorContainer}
                      onChange={(e) => setEstimatorContainer(e.target.value as any)}
                      className="w-full p-2 rounded border border-gray-300 font-medium"
                    >
                      <option value="20FT">20 FT Standard FCL</option>
                      <option value="40FTHQ">40 FT High Cube (HQ) FCL</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-brand-dark text-white rounded-lg space-y-1 mt-2">
                  <span className="text-brand-gold text-[10px] font-bold uppercase tracking-wider block">Estimated Payload Capacity:</span>
                  <div className="font-serif text-2xl font-bold text-white">
                    {estimatorContainer === '40FTHQ' ? '6.8 to 7.8 Metric Tonnes' : '2.8 to 3.2 Metric Tonnes'}
                  </div>
                  <span className="text-[11px] text-amber-200/80 block">
                    Packed in {estimatorContainer === '40FTHQ' ? '~280 to 310 Bulk 25kg Export Poly Bags' : '~110 to 125 Bulk 25kg Export Poly Bags'}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: '25kg Poly Bulk Bags', desc: 'Primary 5-layer nitrogen flushed moisture barrier poly bags with outer woven sack.', icon: Package },
                { title: '10kg Corrugated Boxes', desc: 'Double-wall corrugated boxes with inner PE pouch for sample or air cargo orders.', icon: Box },
                { title: 'Palletized Container Stacking', desc: 'Heat-treated wooden or ISPM-15 compliant plastic pallets with shrink wrap.', icon: Box },
                { title: 'Phytosanitary Certification', desc: 'Official Plant Quarantine inspection certificate issued prior to port departure.', icon: ShieldCheck },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-xl border border-amber-900/10 shadow-sm space-y-2">
                  <item.icon className="w-6 h-6 text-brand-gold" />
                  <h4 className="font-serif text-base font-bold text-brand-dark">{item.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT SHOWROOM CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            B2B Product Catalogue
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">
            Explore Our 3 Core Product Categories
          </h2>
          <p className="text-gray-600 text-sm">
            Organized systematically for international wholesalers, food processors, and gourmet distributors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* CATEGORY A */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-900/10 hover:border-brand-gold transition-all group flex flex-col">
            <div className="relative h-48 bg-brand-dark">
              <Image
                src="/images/WhatsApp Image 2026-11-16 at 12.39.26.jpeg"
                alt="Regular Makhana 3 to 7 suta"
                fill
                className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-brand-primary text-amber-100 text-xs font-bold px-3 py-1 rounded">
                CATEGORY A
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                  Regular Machine-Graded Makhana
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Available in 5 distinct uniform sizes: <strong>3 Suta, 4 Suta, 5 Suta, 6 Suta, and 7 Suta</strong>. Machine-cleaned and dried.
                </p>
              </div>
              <ul className="text-xs text-gray-700 space-y-1.5 border-t border-gray-100 pt-3">
                <li className="flex items-center gap-2">✓ 3 Suta (9-11mm) - Food Processing</li>
                <li className="flex items-center gap-2">✓ 4 & 5 Suta (12-16mm) - Standard Wholesale</li>
                <li className="flex items-center gap-2">✓ 6 & 7 Suta (16-18mm+) - Jumbo Premium</li>
              </ul>
              <Link
                href="/products?category=REGULAR"
                className="block w-full text-center py-2.5 rounded bg-brand-ivoryDark text-brand-dark font-semibold text-xs hover:bg-brand-gold hover:text-brand-dark transition-colors"
              >
                Explore Regular Category →
              </Link>
            </div>
          </div>

          {/* CATEGORY B */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-900/10 hover:border-brand-gold transition-all group flex flex-col">
            <div className="relative h-48 bg-brand-dark">
              <Image
                src="/images/WhatsApp Image 2026-11-16 at 12.39.274.jpeg"
                alt="Mixed Size Makhana"
                fill
                className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-brand-primary text-amber-100 text-xs font-bold px-3 py-1 rounded">
                CATEGORY B
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                  Mixed Size & Batch Combinations
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Random mixed harvest sizes or specific proportion blends (e.g. 40% 4 Suta + 40% 5 Suta + 20% 6 Suta) for economical bulk buying.
                </p>
              </div>
              <ul className="text-xs text-gray-700 space-y-1.5 border-t border-gray-100 pt-3">
                <li className="flex items-center gap-2">✓ Commercial Random Harvest Mix</li>
                <li className="flex items-center gap-2">✓ Custom Proportion Ratio Blends</li>
                <li className="flex items-center gap-2">✓ Batch-Specific Composition Sheets</li>
              </ul>
              <Link
                href="/products?category=MIXED"
                className="block w-full text-center py-2.5 rounded bg-brand-ivoryDark text-brand-dark font-semibold text-xs hover:bg-brand-gold hover:text-brand-dark transition-colors"
              >
                Explore Mixed Size Category →
              </Link>
            </div>
          </div>

          {/* CATEGORY C */}
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-900/10 hover:border-brand-gold transition-all group flex flex-col">
            <div className="relative h-48 bg-brand-dark">
              <Image
                src="/images/WhatsApp Image 2026-11-16 at 12.39.284.jpeg"
                alt="Handpicked Makhana"
                fill
                className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-brand-gold text-brand-dark text-xs font-bold px-3 py-1 rounded">
                CATEGORY C (PREMIUM)
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                  Triple-Sorted Handpicked Makhana
                </h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Manual handpicking past machine sorting. Zero remaining husk, zero shell fragments, and immaculate snow-white appearance.
                </p>
              </div>
              <ul className="text-xs text-gray-700 space-y-1.5 border-t border-gray-100 pt-3">
                <li className="flex items-center gap-2">✓ Handpicked Across 3, 4, 5, 6 & 7 Suta</li>
                <li className="flex items-center gap-2">✓ AAA Gourmet Export Grade</li>
                <li className="flex items-center gap-2">✓ Zero Shell Fragments & Low Moisture</li>
              </ul>
              <Link
                href="/products?category=HANDPICKED"
                className="block w-full text-center py-2.5 rounded bg-brand-ivoryDark text-brand-dark font-semibold text-xs hover:bg-brand-gold hover:text-brand-dark transition-colors"
              >
                Explore Handpicked Category →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
            Buyer Knowledge Base
          </span>
          <h2 className="font-serif text-3xl font-bold text-brand-dark">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-amber-900/10 overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-5 flex justify-between items-center gap-4 focus:outline-none"
              >
                <span className="font-serif text-base font-bold text-brand-dark">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-gold transition-transform shrink-0 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs text-gray-700 leading-relaxed border-t border-gray-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. DIRECT CONTACT INQUIRY SECTION */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm border border-amber-900/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-brand-gold uppercase tracking-widest">
              Direct Contact Desk
            </span>
            <h2 className="font-serif text-3xl font-bold text-brand-dark">
              Connect Directly With Our Export Desk
            </h2>
            <p className="text-xs text-gray-600 leading-relaxed">
              Have specific size requirements, target pricing, or custom packaging needs? Connect directly via WhatsApp or Email.
            </p>
            <div className="space-y-3 pt-4 text-xs">
              <div className="flex items-center gap-3 p-3 bg-brand-light rounded">
                <Building2 className="w-5 h-5 text-brand-primary" />
                <div>
                  <span className="font-bold text-brand-dark block">Headquarters & Processing</span>
                  <span className="text-gray-600">{settings.officeAddress}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-brand-light rounded">
                <Globe className="w-5 h-5 text-brand-primary" />
                <div>
                  <span className="font-bold text-brand-dark block">Export Sea Ports</span>
                  <span className="text-gray-600">{settings.exportPorts.join(', ')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-brand-ivory p-6 rounded-xl border border-amber-900/10 space-y-4">
            <h3 className="font-serif text-lg font-bold text-brand-dark">Direct Wholesale Inquiry Form</h3>
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Company / Organization *</label>
                  <input
                    type="text"
                    required
                    value={inquiryCompany}
                    onChange={(e) => setInquiryCompany(e.target.value)}
                    placeholder="Global Foods Ltd."
                    className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="john@company.com"
                    className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Country of Import *</label>
                  <input
                    type="text"
                    required
                    value={inquiryCountry}
                    onChange={(e) => setInquiryCountry(e.target.value)}
                    placeholder="United States, UAE, Germany, etc."
                    className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">Inquiry Details / Quantity Requirements</label>
                <textarea
                  rows={3}
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Specify Suta sizes required, estimated volume in Metric Tonnes, or packaging preferences..."
                  className="w-full p-2.5 rounded border border-gray-300 focus:outline-none focus:border-brand-primary"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleInquirySubmit('whatsapp')}
                  className="w-full py-3 rounded bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-500 transition-colors shadow flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Send via WhatsApp
                </button>

                <button
                  type="button"
                  onClick={() => handleInquirySubmit('email')}
                  className="w-full py-3 rounded bg-brand-gold text-brand-dark font-bold text-xs hover:bg-brand-goldHover transition-colors shadow flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Send via Direct Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
