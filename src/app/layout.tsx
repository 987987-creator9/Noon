import './globals.css';
import type { Metadata } from 'next';
import LayoutWrapper from '@/components/LayoutWrapper';

export const metadata: Metadata = {
  title: 'Royal Makhana India | B2B Digital Fox Nuts Export Showroom',
  description: 'Official B2B digital export showroom for Indian Makhana (Fox Nuts). Explore 3 to 7 Suta sizes, mixed compositions, and triple-sorted handpicked AAA quality. Direct WhatsApp & Email quotation.',
  keywords: 'Makhana supplier India, Fox Nuts export, 3 suta makhana, 4 suta makhana, 5 suta makhana, 6 suta makhana, 7 suta makhana, raw foxnuts wholesale, handpicked makhana exporter, Mithila makhana',
  openGraph: {
    title: 'Royal Makhana India | B2B Digital Export Showroom',
    description: 'Direct Origin Processor & Wholesale Exporter of Raw Indian Fox Nuts (Euryale Ferox). Explore Suta sizes & request bulk quotes.',
    url: 'https://royalmakhana.com',
    siteName: 'Royal Makhana India',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Royal Makhana India Wholesale Fox Nuts Showroom',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WholesaleStore',
    name: 'Royal Makhana India',
    description: 'Processor & Global Wholesale Exporter of Raw Indian Fox Nuts (Euryale Ferox).',
    url: 'https://royalmakhana.com',
    telephone: '+919202248120',
    email: 'noreply@bharatraders.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Khari Baoli',
      addressLocality: 'Delhi',
      postalCode: '110006',
      addressCountry: 'India',
    },
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Makhana Suta Sizes',
      itemListElement: [
        { '@type': 'Offer', name: '3 Suta Regular Makhana (9-11mm)' },
        { '@type': 'Offer', name: '4 Suta Regular Makhana (12-13.5mm)' },
        { '@type': 'Offer', name: '5 Suta Regular Makhana (14-16mm)' },
        { '@type': 'Offer', name: '6 Suta Jumbo Makhana (16-18mm)' },
        { '@type': 'Offer', name: '7 Suta Super Jumbo King Makhana (18mm+)' },
        { '@type': 'Offer', name: 'Handpicked AAA Gourmet Makhana' },
      ],
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-brand-ivory text-gray-900 min-h-screen flex flex-col antialiased selection:bg-brand-gold selection:text-brand-dark">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
