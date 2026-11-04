'use client';

import { BusinessSettings, Product, MediaItem, SampleRequest, WholesaleQuotation, BuyerProfile } from '@/types';
import { initialBusinessSettings, sampleProducts, sampleMediaItems, sampleSampleRequests, sampleQuotations } from './data';

const SETTINGS_KEY = 'makhana_settings';
const PRODUCTS_KEY = 'makhana_products';
const MEDIA_KEY = 'makhana_media';
const SAMPLES_KEY = 'makhana_samples';
const QUOTES_KEY = 'makhana_quotes';
const AUTH_KEY = 'makhana_user';

export function getStoredSettings(): BusinessSettings {
  if (typeof window === 'undefined') return initialBusinessSettings;
  try {
    const item = localStorage.getItem(SETTINGS_KEY);
    return item ? JSON.parse(item) : initialBusinessSettings;
  } catch {
    return initialBusinessSettings;
  }
}

export function saveStoredSettings(settings: BusinessSettings): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function getStoredProducts(): Product[] {
  if (typeof window === 'undefined') return sampleProducts;
  try {
    const item = localStorage.getItem(PRODUCTS_KEY);
    return item ? JSON.parse(item) : sampleProducts;
  } catch {
    return sampleProducts;
  }
}

export function saveStoredProducts(products: Product[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function getStoredMedia(): MediaItem[] {
  if (typeof window === 'undefined') return sampleMediaItems;
  try {
    const item = localStorage.getItem(MEDIA_KEY);
    return item ? JSON.parse(item) : sampleMediaItems;
  } catch {
    return sampleMediaItems;
  }
}

export function saveStoredMedia(media: MediaItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MEDIA_KEY, JSON.stringify(media));
}

export function getStoredSamples(): SampleRequest[] {
  if (typeof window === 'undefined') return sampleSampleRequests;
  try {
    const item = localStorage.getItem(SAMPLES_KEY);
    return item ? JSON.parse(item) : sampleSampleRequests;
  } catch {
    return sampleSampleRequests;
  }
}

export function saveStoredSamples(samples: SampleRequest[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SAMPLES_KEY, JSON.stringify(samples));
}

export function getStoredQuotes(): WholesaleQuotation[] {
  if (typeof window === 'undefined') return sampleQuotations;
  try {
    const item = localStorage.getItem(QUOTES_KEY);
    return item ? JSON.parse(item) : sampleQuotations;
  } catch {
    return sampleQuotations;
  }
}

export function saveStoredQuotes(quotes: WholesaleQuotation[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
}

export function getStoredUser(): BuyerProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const item = localStorage.getItem(AUTH_KEY);
    return item ? JSON.parse(item) : null;
  } catch {
    return null;
  }
}

export function saveStoredUser(user: BuyerProfile | null): void {
  if (typeof window === 'undefined') return;
  if (user) {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_KEY);
  }
}
