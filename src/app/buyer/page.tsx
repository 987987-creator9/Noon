'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Package, FileText, Download, LogOut, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { getStoredUser, saveStoredUser, getStoredSamples, getStoredQuotes } from '@/lib/store';
import { BuyerProfile, SampleRequest, WholesaleQuotation } from '@/types';

export default function BuyerDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<BuyerProfile | null>(null);
  const [samples, setSamples] = useState<SampleRequest[]>([]);
  const [quotes, setQuotes] = useState<WholesaleQuotation[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<WholesaleQuotation | null>(null);

  useEffect(() => {
    const activeUser = getStoredUser();
    if (!activeUser) {
      // Default demo buyer if not logged in
      const demoUser: BuyerProfile = {
        id: 'user-demo-1',
        email: 'e.chen@globalnutricorp.sg',
        fullName: 'Elizabeth Chen',
        companyName: 'Global NutriCorp International',
        phone: '+65 6789 0123',
        country: 'Singapore',
        businessType: 'Supermarket Chain / Distributor',
        role: 'buyer',
      };
      setUser(demoUser);
    } else {
      setUser(activeUser);
    }

    setSamples(getStoredSamples());
    setQuotes(getStoredQuotes());
  }, []);

  const handleLogout = () => {
    saveStoredUser(null);
    router.push('/login');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Profile Banner */}
      <div className="bg-brand-dark text-white p-8 rounded-2xl border border-brand-gold/40 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-gold text-brand-dark font-serif font-bold text-2xl flex items-center justify-center">
            {user?.fullName ? user.fullName[0] : 'B'}
          </div>
          <div>
            <span className="text-xs font-bold text-brand-gold uppercase tracking-wider block">
              Registered International Buyer
            </span>
            <h1 className="font-serif text-2xl font-bold text-white">{user?.fullName}</h1>
            <p className="text-xs text-amber-100/80">
              {user?.companyName} • {user?.country} ({user?.email})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/request-quote"
            className="px-4 py-2 bg-brand-gold text-brand-dark text-xs font-bold rounded hover:bg-brand-goldHover"
          >
            + New RFQ Request
          </Link>
          <button
            onClick={handleLogout}
            className="p-2 bg-white/10 text-amber-200 hover:text-white rounded text-xs flex items-center gap-1"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Sample Requests */}
        <div className="lg:col-span-6 bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h2 className="font-serif text-lg font-bold text-brand-dark flex items-center gap-2">
              <Package className="w-5 h-5 text-brand-gold" /> Paid Sample Requests ({samples.length})
            </h2>
            <Link href="/request-sample" className="text-xs font-semibold text-brand-primary hover:underline">
              + Request Sample
            </Link>
          </div>

          <div className="space-y-3">
            {samples.map((s) => (
              <div key={s.id} className="p-4 bg-brand-ivory rounded-lg border border-amber-900/10 space-y-2 text-xs">
                <div className="flex justify-between items-center font-bold">
                  <span className="font-serif text-sm text-brand-dark">{s.requestNumber}</span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                    {s.status}
                  </span>
                </div>
                <div className="text-gray-700">
                  Product: <strong>{s.productName}</strong> ({s.sutaSize} - {s.quality})
                </div>
                <div className="flex justify-between text-[11px] text-gray-500 pt-1 border-t border-gray-200/60">
                  <span>Sample Qty: {s.sampleQtyKg} kg</span>
                  <span>Tracking: {s.trackingNumber || 'Pending Dispatch'}</span>
                </div>
              </div>
            ))}

            {samples.length === 0 && (
              <div className="p-6 text-center text-xs text-gray-500">No sample requests submitted yet.</div>
            )}
          </div>
        </div>

        {/* Right Col: Wholesale Quotations */}
        <div className="lg:col-span-6 bg-white p-6 rounded-xl border border-amber-900/10 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h2 className="font-serif text-lg font-bold text-brand-dark flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-gold" /> Wholesale Quotations ({quotes.length})
            </h2>
            <Link href="/request-quote" className="text-xs font-semibold text-brand-primary hover:underline">
              + Submit RFQ
            </Link>
          </div>

          <div className="space-y-3">
            {quotes.map((q) => (
              <div key={q.id} className="p-4 bg-brand-ivory rounded-lg border border-amber-900/10 space-y-2 text-xs">
                <div className="flex justify-between items-center font-bold">
                  <span className="font-serif text-sm text-brand-dark">{q.quoteNumber}</span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {q.status}
                  </span>
                </div>
                <div className="text-gray-700">
                  Items: <strong>{q.items.length} Product(s)</strong> | Dest: {q.destinationPort || q.country}
                </div>
                {q.totalAmount && (
                  <div className="font-bold text-brand-primary text-sm">
                    Total: ${q.totalAmount.toLocaleString()} {q.currency}
                  </div>
                )}
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[10px] text-gray-500">
                    Created: {new Date(q.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => setSelectedQuote(q)}
                    className="px-3 py-1 bg-brand-dark text-brand-gold rounded text-[11px] font-bold hover:bg-brand-primary"
                  >
                    View Official Quote PDF
                  </button>
                </div>
              </div>
            ))}

            {quotes.length === 0 && (
              <div className="p-6 text-center text-xs text-gray-500">No quotation requests submitted yet.</div>
            )}
          </div>
        </div>
      </div>

      {/* Official PDF Quote Viewer Modal */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-white text-gray-900 rounded-2xl overflow-hidden shadow-2xl space-y-6 p-8 border-4 border-brand-gold max-h-[90vh] overflow-y-auto">
            {/* PDF Printable Document Header */}
            <div className="flex justify-between items-start border-b-2 border-brand-dark pb-4">
              <div>
                <span className="font-serif text-2xl font-bold text-brand-dark block">ROYAL FOXNUTS INDIA</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block">
                  Official Wholesale Export Quotation
                </span>
                <span className="text-xs text-gray-600 mt-1 block">
                  Origin Hub: Mithila Region, Bihar, India
                </span>
              </div>
              <div className="text-right">
                <span className="font-serif text-lg font-bold text-brand-gold block">{selectedQuote.quoteNumber}</span>
                <span className="text-xs text-gray-500">Date: {new Date(selectedQuote.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* Buyer & Terms Meta */}
            <div className="grid grid-cols-2 gap-4 text-xs p-4 bg-brand-ivory rounded-lg border border-amber-900/10">
              <div>
                <span className="font-bold text-brand-dark block">Quotation For:</span>
                <div>{selectedQuote.buyerName}</div>
                <div>{selectedQuote.companyName}</div>
                <div>{selectedQuote.country}</div>
              </div>
              <div>
                <span className="font-bold text-brand-dark block">Logistics & Trade Terms:</span>
                <div>Shipping Terms: <strong>{selectedQuote.shippingTerms || 'CIF'}</strong></div>
                <div>Port: <strong>{selectedQuote.destinationPort || 'As agreed'}</strong></div>
                <div>Validity: <strong>15 Days</strong></div>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-brand-dark text-white font-serif">
                  <th className="p-2.5">Product</th>
                  <th className="p-2.5">Suta Size</th>
                  <th className="p-2.5">Qty (KG)</th>
                  <th className="p-2.5">Price/KG</th>
                  <th className="p-2.5 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {selectedQuote.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="p-2.5 font-bold">{item.productName}</td>
                    <td className="p-2.5">{item.sutaSize} ({item.quality})</td>
                    <td className="p-2.5">{item.quantityKg} kg</td>
                    <td className="p-2.5">${item.adminPricePerKg || 12.50}</td>
                    <td className="p-2.5 text-right font-bold">
                      ${((item.adminPricePerKg || 12.50) * item.quantityKg).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total Calculations */}
            <div className="text-right space-y-1 text-xs border-t border-gray-200 pt-4">
              <div>Shipping & Freight Charges: <strong>${selectedQuote.shippingCharge || 1200}</strong></div>
              <div>Export Packaging & Palletizing: <strong>${selectedQuote.packagingCharge || 400}</strong></div>
              <div className="font-serif text-xl font-bold text-brand-dark pt-2">
                Grand Total: ${selectedQuote.totalAmount ? selectedQuote.totalAmount.toLocaleString() : '15,600'} {selectedQuote.currency}
              </div>
            </div>

            {/* Payment & Action Buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedQuote(null)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded text-xs font-semibold hover:bg-gray-300"
              >
                Close Window
              </button>
              <button
                onClick={() => window.print()}
                className="px-6 py-2 bg-brand-gold text-brand-dark rounded text-xs font-bold hover:bg-brand-goldHover shadow"
              >
                Print / Save PDF Quotation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
