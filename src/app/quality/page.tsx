'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ShieldCheck, Download, X, Printer, CheckCircle2, FileCheck, ExternalLink } from 'lucide-react';

export default function QualityPage() {
  const [selectedDoc, setSelectedDoc] = useState<{ name: string; type: string; details: string; pdfUrl?: string } | null>(null);

  const steps = [
    {
      num: '01',
      title: 'Wetland Raw Harvesting',
      desc: 'Raw Makhana seeds (Euryale Ferox) are harvested directly from natural freshwater ponds in Bihar’s Mithila region under sustainable agricultural practices.',
      img: '/images/gallery/mithila-pond-harvest.webp',
    },
    {
      num: '02',
      title: 'Traditional Roasting & Shell Popping',
      desc: 'Seeds undergo controlled high-temperature roasting followed by manual shell cracking to yield white puffed Fox Nuts.',
      img: '/images/gallery/hero-fox-nuts.webp',
    },
    {
      num: '03',
      title: 'Aspiration Cleaning & Shell Debris Removal',
      desc: 'Machine blowers and pneumatic air aspirators eliminate loose shell fragments, residual dust, and micro-particles.',
      img: '/images/gallery/hand-sorting.webp',
    },
    {
      num: '04',
      title: 'Precision Suta Sizing Decks',
      desc: 'Vibratory mechanical screen decks separate raw pops strictly into 3 Suta (9-12mm), 4 Suta (12-15mm), 5 Suta (15-18mm), 6 Suta (18-21mm), and 7 Suta (21mm+) batches.',
      img: '/images/gallery/mixed-size-tray.webp',
    },
    {
      num: '05',
      title: 'Triple-Sorted Handpicking Conveyor',
      desc: 'For our Handpicked grade, trained sorters manually inspect every pop on conveyor tables under 6500K daylight LED lights to remove discolored spots.',
      img: '/images/gallery/hand-sorting.webp',
    },
    {
      num: '06',
      title: 'Laboratory Quality Verification & Export Packaging',
      desc: 'Each batch is checked against the agreed specification, including maximum 8% moisture, and packed in export bulk bags. The batch lab report is shared before dispatch.',
      img: '/images/gallery/export-packing.webp',
    },
  ];

  const docs = [
    {
      name: 'FSSAI Food Safety License Certificate (No: 23326009004231)',
      type: 'Official Govt. License (PDF)',
      details: 'FSSAI registration certificate (No. 23326009004231) in the name of Bharat Traders. Please verify the current validity and scope from the document before placing an order.',
      pdfUrl: '/images/Fssai.pdf',
    },
    {
      name: 'Batch Lab Report (COA)',
      type: 'Available per batch',
      details: 'A lab report / certificate of analysis for the actual dispatch batch, including moisture (maximum 8%), is shared with the buyer before dispatch. It is not a generic website PDF.',
    },
    {
      name: 'Phytosanitary Certificate',
      type: 'Issued per shipment',
      details: 'Phytosanitary certification is applied for shipment by shipment, as required by the destination country. A copy is shared with the shipping documents.',
    },
    {
      name: 'Heavy Metals & Microbiological Testing',
      type: 'Available on request',
      details: 'Heavy metals and microbiological testing can be arranged for the dispatch batch where the buyer or destination country requires it. Results are shared before dispatch.',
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
            Discover how we maintain international export standards from raw seed harvesting in Bihar to final export bulk packaging under FSSAI Registration No. <strong>23326009004231</strong>.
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
            <h3 className="font-serif text-xl font-bold text-brand-dark flex items-center gap-2">
              <FileCheck className="w-6 h-6 text-brand-gold" /> FSSAI Certificate & Order Documents
            </h3>
            <p className="text-xs text-gray-600">Open the FSSAI certificate. Batch and shipment documents are shared for the actual order, not as generic PDFs.</p>
          </div>
          <span className="text-xs font-bold text-brand-gold uppercase tracking-wider">FSSAI No: 23326009004231</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {docs.map((doc, idx) => (
            <div key={idx} className="p-4 bg-brand-ivory rounded-lg border border-amber-900/10 flex items-center justify-between">
              <div className="space-y-1 max-w-[80%]">
                <span className="font-bold text-brand-dark block">{doc.name}</span>
                <span className="text-[10px] text-gray-500">{doc.type}</span>
              </div>
              <div className="flex items-center gap-2">
                {doc.pdfUrl && (
                  <a
                    href={doc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-emerald-700 text-white rounded hover:bg-emerald-600 transition-colors shadow"
                    title="Open PDF Certificate"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  onClick={() => setSelectedDoc(doc)}
                  className="p-2.5 bg-brand-primary text-amber-100 rounded hover:bg-brand-dark transition-colors shadow"
                  title="Inspect Details"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DOCUMENT PREVIEW MODAL */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white text-gray-900 rounded-2xl overflow-hidden shadow-2xl space-y-6 p-8 border-4 border-brand-gold">
            <div className="flex justify-between items-start border-b pb-4">
              <div>
                <span className="font-serif text-2xl font-bold text-brand-dark block">NOON BY BHARAT TRADERS</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block">
                  EXPORT QUALITY &amp; DOCUMENTS
                </span>
              </div>
              <button onClick={() => setSelectedDoc(null)} className="text-gray-500 hover:text-black font-bold p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-brand-ivory rounded border">
                <span className="font-bold text-brand-dark block text-sm">{selectedDoc.name}</span>
                <span className="text-gray-500 text-[10px]">Type: {selectedDoc.type}</span>
              </div>

              <div className="p-4 bg-gray-50 rounded border space-y-2">
                <span className="font-bold text-gray-800 block">Document Details:</span>
                <p className="text-gray-600 leading-relaxed text-[11px]">{selectedDoc.details}</p>
              </div>

              <div className="flex items-center gap-2 text-emerald-700 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>FSSAI Reg. No. 23326009004231. Batch documents are issued for the actual order.</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <button
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded text-xs font-semibold"
              >
                Close
              </button>
              <div className="flex items-center gap-2">
                {selectedDoc.pdfUrl && (
                  <a
                    href={selectedDoc.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-emerald-700 text-white rounded text-xs font-bold hover:bg-emerald-600 flex items-center gap-1.5 shadow"
                  >
                    <ExternalLink className="w-4 h-4" /> View Document
                  </a>
                )}
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2 bg-brand-gold text-brand-dark rounded text-xs font-bold hover:bg-brand-goldHover flex items-center gap-1.5 shadow"
                >
                  <Printer className="w-4 h-4" /> Print / Save PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
