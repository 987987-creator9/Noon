export type CategoryType = 'REGULAR' | 'MIXED' | 'HANDPICKED';

export type SutaSize = '3 Suta' | '4 Suta' | '5 Suta' | '6 Suta' | '7 Suta' | 'Mixed';

export type QualitySelection = 'Regular' | 'Handpicked';

export type StockStatus = 'AVAILABLE' | 'LIMITED' | 'COMING_SOON' | 'OUT_OF_STOCK';

export interface MixedCompositionItem {
  sutaSize: SutaSize;
  percentage: number;
}

export interface ProductBatch {
  id: string;
  batchNumber: string;
  productId: string;
  sutaSize: SutaSize;
  quality: QualitySelection;
  moisturePct: number;
  brokenPct: number;
  purityPct: number;
  yellowPopPct?: number;       // Discolored/yellow pop percentage
  hardSeedPct?: number;        // Unpopped hard seed / Kanki percentage
  foreignMatterPct?: number;   // Organic foreign matter percentage
  poppingExpansionRatio?: string; // Volumetric expansion ratio (e.g. 1:12)
  exactMmRange: string;
  availableQtyKg: number;
  stockStatus: StockStatus;
  mixedComposition?: MixedCompositionItem[];
  packagingAvailable: string[];
  specSheetUrl?: string;
  labCertificateUrl?: string;
  notes?: string;
  dateAdded: string;
  images?: string[];
  videos?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryType;
  sutaSize: SutaSize;
  quality: QualitySelection;
  tagline: string;
  description: string;
  images: string[];
  videos?: string[];
  minOrderQtyKg: number;
  container20ftCapacityKg?: number;
  container40ftHqCapacityKg?: number;
  sampleAvailable: boolean;
  batches: ProductBatch[];
  isFeatured?: boolean;
}

export interface MediaItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  title: string;
  category: 'Overview' | 'Close-Up' | 'Grading' | 'Handpicked' | 'Packaging' | 'Warehouse' | 'Processing';
  productId?: string;
  batchId?: string;
  thumbnailUrl?: string;
  caption?: string;
}

export interface SampleRequest {
  id: string;
  requestNumber: string;
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  deliveryAddress: string;
  productId: string;
  productName: string;
  sutaSize: SutaSize;
  quality: QualitySelection;
  batchId?: string;
  sampleQtyKg: number;
  packagingPreference: string;
  additionalNotes?: string;
  status: 'PENDING' | 'UNDER_REVIEW' | 'APPROVED' | 'AWAITING_PAYMENT' | 'PAYMENT_RECEIVED' | 'PREPARING' | 'DISPATCHED' | 'DELIVERED' | 'REJECTED' | 'CANCELLED';
  sampleCharge?: number;
  shippingCharge?: number;
  totalCharge?: number;
  currency?: string;
  trackingNumber?: string;
  createdAt: string;
}

export interface QuotationItem {
  productId: string;
  productName: string;
  sutaSize: string;
  quality: string;
  batchId?: string;
  quantityKg: number;
  targetPricePerKg?: number;
  adminPricePerKg?: number;
  subtotal?: number;
}

export interface WholesaleQuotation {
  id: string;
  quoteNumber: string;
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  businessType: string;
  destinationPort?: string;
  shippingTerms?: string;
  containerType?: '20FT FCL' | '40FT HQ FCL' | 'LCL Air Express';
  phytosanitaryRequired?: boolean;
  originCertificateRequired?: boolean;
  items: QuotationItem[];
  currency: string;
  shippingCharge?: number;
  packagingCharge?: number;
  taxAmount?: number;
  totalAmount?: number;
  paymentTerms?: string;
  deliveryTerms?: string;
  validityDays?: number;
  adminNotes?: string;
  status: 'NEW' | 'UNDER_REVIEW' | 'PREPARED' | 'SENT' | 'NEGOTIATION' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  createdAt: string;
}

export interface BusinessSettings {
  brandName: string;
  companyTagline: string;
  logoUrl: string;
  businessOrigin: string;
  contactEmail: string;
  contactPhone: string;
  whatsappNumber: string;
  officeAddress: string;
  warehouseAddress: string;
  defaultCurrency: string;
  exportPorts: string[];
  hideExactInventoryQty: boolean;
  heroHeadline: string;
  heroSubheadline: string;
  aboutText: string;
}

export interface BuyerProfile {
  id: string;
  email: string;
  fullName: string;
  companyName: string;
  phone: string;
  country: string;
  businessType: string;
  taxId?: string;
  address?: string;
  role: 'buyer' | 'super_admin' | 'product_manager' | 'media_manager' | 'order_manager' | 'enquiry_manager';
}
