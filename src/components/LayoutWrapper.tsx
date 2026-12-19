'use client';

import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getStoredSettings } from '@/lib/store';
import { BusinessSettings } from '@/types';
import { MessageSquare } from 'lucide-react';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);

  useEffect(() => {
    setSettings(getStoredSettings());

    const handleStorage = () => {
      setSettings(getStoredSettings());
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const activeSettings = settings || getStoredSettings();
  const cleanWhatsapp = activeSettings.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <>
      <Header settings={activeSettings} />
      <main className="flex-grow">{children}</main>
      <Footer settings={activeSettings} />

      {/* Floating Direct WhatsApp Quick Action Button */}
      <a
        href={`https://wa.me/${cleanWhatsapp}?text=Hello, I am inspecting your Digital Makhana Showroom and would like to inquire about wholesale export.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 group transition-all duration-300 hover:scale-110 border-2 border-white no-print"
        title="Direct Export WhatsApp Inquiry"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="hidden sm:block max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold whitespace-nowrap pr-1">
          Wholesale WhatsApp Desk
        </span>
      </a>
    </>
  );
}
