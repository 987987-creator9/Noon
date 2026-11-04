'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Shield, ArrowRight } from 'lucide-react';
import { saveStoredUser } from '@/lib/store';
import { BuyerProfile } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);

  const [formData, setFormData] = useState({
    email: 'buyer@globalnutricorp.com',
    fullName: 'Elizabeth Chen',
    companyName: 'Global NutriCorp International',
    phone: '+65 6789 0123',
    country: 'Singapore',
    businessType: 'Supermarket Chain / Importer',
    password: 'password123',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const user: BuyerProfile = {
      id: `user-${Date.now()}`,
      email: formData.email,
      fullName: formData.fullName,
      companyName: formData.companyName,
      phone: formData.phone,
      country: formData.country,
      businessType: formData.businessType,
      role: 'buyer',
    };

    saveStoredUser(user);
    alert(`Logged in as ${user.fullName} (${user.companyName})`);
    router.push('/buyer');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white p-8 rounded-2xl border border-amber-900/10 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-brand-gold/20 text-brand-gold border border-brand-gold/40 flex items-center justify-center mx-auto">
            <User className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-brand-dark">
            {isSignup ? 'Register Buyer Account' : 'International Buyer Portal Login'}
          </h1>
          <p className="text-xs text-gray-500">
            Access your wholesale RFQs, paid sample tracking, and downloadable PDF quotations.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          {isSignup && (
            <>
              <div>
                <label className="block text-gray-700 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full p-2.5 rounded border border-gray-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Country *</label>
                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full p-2.5 rounded border border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">Business Type</label>
                  <input
                    type="text"
                    value={formData.businessType}
                    onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                    className="w-full p-2.5 rounded border border-gray-300"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-gray-700 font-bold mb-1">Business Email *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-1">Password *</label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full p-2.5 rounded border border-gray-300"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded bg-brand-dark text-brand-gold font-bold text-xs hover:bg-brand-primary transition-colors shadow"
          >
            {isSignup ? 'Complete Registration' : 'Sign In to Buyer Portal'}
          </button>
        </form>

        <div className="text-center pt-2 text-xs border-t border-gray-100">
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-brand-primary font-semibold hover:underline"
          >
            {isSignup ? 'Already have an account? Sign in' : 'New buyer? Create a wholesale account'}
          </button>
        </div>
      </div>
    </div>
  );
}
