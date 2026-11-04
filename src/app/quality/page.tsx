'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Award, FileText, Download, CheckCircle2, ArrowRight } from 'lucide-react';

export default function QualityPage() {
  const steps = [
    {
      num: '01',
      title: 'Wetland Raw Harvesting',
      desc: 'Raw Makhana seeds (Euryale Ferox) are harvested directly from natural freshwater ponds in Bihar’s Mithila region under sustainable agricultural practices.',
      img: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '02',
      title: 'Traditional Roasting & Popping',
      desc: 'Seeds undergo controlled high-temperature roasting followed by manual shell cracking to yield white puffed Fox Nuts.',
      img: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '03',
      title: 'Aspiration Cleaning & Shell Debris Removal',
      desc: 'Machine blowers and air aspirators eliminate loose shell fragments, residual dust, and micro-particles.',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '04',
      title: 'Precision Suta Sizing Decks',
      desc: 'Vibratory mechanical screen decks separate raw pops strictly into 3 Suta (9-11mm), 4 Suta (12-13.5mm), 5 Suta (14-16mm), 6 Suta (16-18mm), and 7 Suta (18mm+) batches.',
      img: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '05',
      title: 'Triple-Sorted Handpicking',
      desc: 'For our Handpicked grade, trained sorters manually inspect every pop on conveyor tables to remove remaining husk or discolored spots.',
      img: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=600&q=80',
    },
    {
      num: '06',
      title: 'Laboratory Quality Verification & Export Packaging',
      desc: 'Each batch is tested for moisture levels under 8%, broken count under 3%, and packed into nitrogen-flushed 25kg bulk export poly bags.',
      img: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="bg-brand-dark text-white rounded-2xl p-8 lg:p-12 shadow-xl border border-brand-gold/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> Quality Assurance Protocol
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Quality & Processing Workflow
          </h1>
          <p className="text-amber-100/90 text-sm leading-relaxed">
            Discover how we maintain international export standards from raw seed harvesting in Bihar to final vacuum bulk packaging.
          </p>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl font-bold text-brand-dark">Our 6-Stage Origin Processing Pipeline</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="bg-white rounded-xl overflow-hidden shadow-sm border border-amber-900/10 flex flex-col justify-between">
              <div className="relative h-48 bg-brand-dark">
                <Image src={step.img} alt={step.title} fill className="object-cover" />
                <div className="absolute top-3 left-3 bg-brand-gold text-brand-dark font-serif font-bold text-sm px-3 py-1 rounded">
                  STAGE {step.num}
                </div>
              </div>
              <div className="p-6 space-y-2 flex-grow">
                <h3 className="font-serif text-lg font-bold text-brand-dark">{step.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Laboratory Reports */}
      <div className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-brand-dark">Verified Quality Certificates & Reports</h3>
            <p className="text-xs text-gray-600">Download authentic lab analysis reports and export compliance documents.</p>
          </div>
          <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">Export Compliance</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          {[
            { name: 'Moisture & Moisture Activity Lab Report', type: 'PDF Document' },
            { name: 'Phytosanitary Export Inspection Certificate', type: 'Official Certificate' },
            { name: 'Heavy Metals & Microbiological Test Sheet', type: 'Lab Analysis' },
          ].map((doc, idx) => (
            <div key={idx} className="p-4 bg-brand-ivory rounded-lg border border-amber-900/10 flex items-center justify-between">
              <div className="space-y-1">
                <span className="font-bold text-brand-dark block">{doc.name}</span>
                <span className="text-[10px] text-gray-500">{doc.type}</span>
              </div>
              <button
                onClick={() => alert(`Downloading document: ${doc.name}`)}
                className="p-2 bg-brand-primary text-amber-100 rounded hover:bg-brand-dark transition-colors"
                title="Download"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
