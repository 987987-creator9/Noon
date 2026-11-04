import './globals.css';
import type { Metadata } from 'next';
import LayoutWrapper from '@/components/LayoutWrapper';

export const metadata: Metadata = {
  title: 'Royal Foxnuts India | Digital Makhana Showroom & B2B Wholesale Platform',
  description: 'Official B2B digital export showroom for Indian Makhana (Fox Nuts). Explore 3 to 7 Suta sizes, mixed compositions, and handpicked batches. Request samples & wholesale quotations.',
  keywords: 'Makhana supplier India, Fox Nuts export, 3 suta makhana, 4 suta makhana, 5 suta makhana, 6 suta makhana, 7 suta makhana, raw foxnuts wholesale, handpicked makhana exporter',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-brand-ivory text-gray-900 min-h-screen flex flex-col antialiased selection:bg-brand-gold selection:text-brand-dark">
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
