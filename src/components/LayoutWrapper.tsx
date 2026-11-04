'use client';

import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getStoredSettings, getStoredUser } from '@/lib/store';
import { BusinessSettings, BuyerProfile } from '@/types';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [user, setUser] = useState<BuyerProfile | null>(null);

  useEffect(() => {
    setSettings(getStoredSettings());
    setUser(getStoredUser());

    const handleStorage = () => {
      setSettings(getStoredSettings());
      setUser(getStoredUser());
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Fallback default settings while mounting
  const activeSettings = settings || getStoredSettings();

  return (
    <>
      <Header settings={activeSettings} user={user} />
      <main className="flex-grow">{children}</main>
      <Footer settings={activeSettings} />
    </>
  );
}
