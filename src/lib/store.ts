'use client';

import { BusinessSettings, Product, MediaItem } from '@/types';
import { initialBusinessSettings, sampleProducts, sampleMediaItems } from './data';

const SETTINGS_KEY = 'makhana_settings_v9';
const PRODUCTS_KEY = 'makhana_products_v9';
const MEDIA_KEY = 'makhana_media_v9';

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
