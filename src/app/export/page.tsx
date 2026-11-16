'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Truck, ShieldCheck, FileText, Building2, CheckCircle2 } from 'lucide-react';

export default function ExportPage() {
  const ports = ['JNPT Nhava Sheva (Mumbai)', 'Kolkata Port (Syama Prasad Mookerjee)', 'Mundra Port (Gujarat)', 'IGI Airport Air Cargo (New Delhi)'];

  const tradeTerms = [
    {
      term: 'Buyer Expense Responsibility Policy',
      desc: "All costs and charges will be borne solely by the Buyer. The Supplier will not be responsible for paying any expenses, including inland transportation, export customs clearance, port loading, sea freight, shipping charges, maritime insurance, or any other related costs. All payments and associated expenses will be the Buyer's responsibility."
    },
    {
      term: 'Supplier Logistics Management Policy',
      desc: "Supplier will be responsible for arranging and managing the complete transportation and logistics process, including pickup, loading, and delivery of the goods from the Bihar processing warehouse to the buyer's designated location. All related arrangements and responsibilities will be handled by the supplier."
    },
    {
      term: 'Advance Order Settlement & Container Stuffing',
      desc: "Dispatch timelines and container loading at the Mithila processing hub are initiated upon verified receipt of advance payment funds as agreed per export invoice."
    },
    {
      term: 'Quality Verification & Phytosanitary Readiness',
      desc: "The supplier issues certified lab analysis reports (0.0% Moisture, Heavy Metals) and Phytosanitary Clearance Certificates for every container dispatch prior to Indian port departure."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="bg-brand-dark text-white rounded-2xl p-8 lg:p-12 shadow-xl border border-brand-gold/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-bold uppercase tracking-wider">
            <Globe className="w-4 h-4" /> Global Wholesale Logistics
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Export & Wholesale Supply Capabilities
          </h1>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            Delivering container-load quantities of raw Indian Fox Nuts under our global export brand <strong>Noon</strong>, operated by registered corporate entity <strong>Bharat Traders</strong>.
          </p>
        </div>
      </div>

      {/* Corporate Entity & Brand Identity Card */}
      <div className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-sm space-y-4">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
          <Building2 className="w-6 h-6 text-brand-gold" />
          <div>
            <h2 className="font-serif text-xl font-bold text-brand-dark">Corporate Entity & Brand Relationship</h2>
            <p className="text-xs text-gray-500">Official legal structure and trademark ownership</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-5 bg-brand-ivory rounded-xl border border-amber-900/10 space-y-2">
            <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block">Registered Corporate Entity</span>
            <h3 className="font-serif text-lg font-bold text-brand-dark">Bharat Traders</h3>
            <p className="text-gray-600 leading-relaxed text-[11px]">
              <strong>Bharat Traders</strong> is the registered Indian corporate entity based at Khari Baoli, Delhi (110006). All commercial contracts, export proforma invoices, phytosanitary filings, customs documentations, and banking transactions are legally executed under Bharat Traders.
            </p>
          </div>

          <div className="p-5 bg-brand-ivory rounded-xl border border-amber-900/10 space-y-2">
            <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider block">Global Wholesale Brand Identity</span>
            <h3 className="font-serif text-lg font-bold text-brand-dark">NOON</h3>
            <p className="text-gray-600 leading-relaxed text-[11px]">
              <strong>Noon</strong> is the official B2B export brand identity under which Bharat Traders processes, packs, and markets its premium 3 to 7 Suta, Mixed, and Handpicked raw Makhana (Fox Nuts) for international importers worldwide.
            </p>
          </div>
        </div>
      </div>

      {/* Trade Terms & Ports */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white p-8 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-brand-dark flex items-center gap-2">
            <Truck className="w-5 h-5 text-brand-gold" /> Supported Trade Terms & Shipping Policies
          </h2>
          <div className="space-y-3 text-xs">
            {tradeTerms.map((t, idx) => (
              <div key={idx} className="p-4 bg-brand-ivory rounded-lg border border-amber-900/10 space-y-1">
                <span className="font-bold text-brand-dark block text-sm">{t.term}</span>
                <span className="text-gray-600 leading-relaxed block">{t.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-8 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-brand-dark flex items-center gap-2">
            <Globe className="w-5 h-5 text-brand-gold" /> Primary Indian Export Departure Ports
          </h2>
          <ul className="space-y-3 text-xs">
            {ports.map((port, idx) => (
              <li key={idx} className="p-3 bg-brand-light rounded border border-brand-primary/20 font-medium text-brand-dark flex items-center justify-between">
                <span>{port}</span>
                <span className="text-[10px] bg-brand-primary text-amber-100 px-2 py-0.5 rounded uppercase font-bold">Container Export</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          href="/request-quote"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-md bg-brand-gold text-brand-dark font-bold text-sm hover:bg-brand-goldHover transition-colors shadow-lg"
        >
          <FileText className="w-4 h-4" />
          <span>Submit Wholesale Export RFQ</span>
        </Link>
      </div>
    </div>
  );
}
