-- Initial PostgreSQL Schema for Digital Makhana Showroom & Wholesale Platform

-- 1. Business Settings
CREATE TABLE IF NOT EXISTS business_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_name TEXT NOT NULL DEFAULT 'Royal Foxnuts India',
  company_tagline TEXT,
  logo_url TEXT,
  business_origin TEXT DEFAULT 'Mithila Region, Bihar, India',
  contact_email TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  office_address TEXT,
  warehouse_address TEXT,
  default_currency TEXT DEFAULT 'USD',
  hide_exact_inventory_qty BOOLEAN DEFAULT FALSE,
  hero_headline TEXT,
  hero_subheadline TEXT,
  about_text TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. User Profiles & Roles
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  company_name TEXT,
  phone TEXT,
  country TEXT,
  business_type TEXT,
  role TEXT DEFAULT 'buyer' CHECK (role IN ('buyer', 'super_admin', 'product_manager', 'media_manager', 'order_manager', 'enquiry_manager')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Categories & Suta Sizes
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL CHECK (name IN ('REGULAR', 'MIXED', 'HANDPICKED')),
  description TEXT
);

-- 4. Products
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  category_name TEXT NOT NULL REFERENCES categories(name),
  suta_size TEXT NOT NULL,
  quality_selection TEXT NOT NULL DEFAULT 'Regular',
  tagline TEXT,
  description TEXT,
  min_order_qty_kg INT DEFAULT 500,
  sample_available BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Product Batches
CREATE TABLE IF NOT EXISTS product_batches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_number TEXT UNIQUE NOT NULL,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  suta_size TEXT NOT NULL,
  quality_selection TEXT NOT NULL,
  moisture_pct NUMERIC(4, 2) DEFAULT 8.0,
  broken_pct NUMERIC(4, 2) DEFAULT 3.0,
  purity_pct NUMERIC(4, 2) DEFAULT 99.0,
  exact_mm_range TEXT,
  available_qty_kg INT DEFAULT 10000,
  stock_status TEXT DEFAULT 'AVAILABLE' CHECK (stock_status IN ('AVAILABLE', 'LIMITED', 'COMING_SOON', 'OUT_OF_STOCK')),
  notes TEXT,
  date_added DATE DEFAULT CURRENT_DATE
);

-- 6. Batch Size Compositions (For Mixed Sizes)
CREATE TABLE IF NOT EXISTS batch_size_compositions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id UUID NOT NULL REFERENCES product_batches(id) ON DELETE CASCADE,
  suta_size TEXT NOT NULL,
  percentage NUMERIC(5, 2) NOT NULL
);

-- 7. Media Attachments
CREATE TABLE IF NOT EXISTS product_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url TEXT NOT NULL,
  media_type TEXT DEFAULT 'image' CHECK (media_type IN ('image', 'video')),
  title TEXT NOT NULL,
  category TEXT DEFAULT 'Overview',
  caption TEXT,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  batch_id UUID REFERENCES product_batches(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Paid Sample Requests
CREATE TABLE IF NOT EXISTS sample_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_number TEXT UNIQUE NOT NULL,
  buyer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  buyer_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  delivery_address TEXT NOT NULL,
  product_id UUID REFERENCES products(id),
  batch_id UUID REFERENCES product_batches(id),
  sample_qty_kg INT DEFAULT 1,
  packaging_preference TEXT,
  additional_notes TEXT,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'UNDER_REVIEW', 'APPROVED', 'AWAITING_PAYMENT', 'PAYMENT_RECEIVED', 'PREPARING', 'DISPATCHED', 'DELIVERED', 'REJECTED', 'CANCELLED')),
  sample_charge NUMERIC(10, 2),
  shipping_charge NUMERIC(10, 2),
  total_charge NUMERIC(10, 2),
  tracking_number TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Wholesale Quotations (RFQs)
CREATE TABLE IF NOT EXISTS quotations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_number TEXT UNIQUE NOT NULL,
  buyer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  buyer_name TEXT NOT NULL,
  company_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  business_type TEXT,
  destination_port TEXT,
  shipping_terms TEXT,
  currency TEXT DEFAULT 'USD',
  shipping_charge NUMERIC(10, 2),
  packaging_charge NUMERIC(10, 2),
  tax_amount NUMERIC(10, 2),
  total_amount NUMERIC(10, 2),
  admin_notes TEXT,
  status TEXT DEFAULT 'NEW' CHECK (status IN ('NEW', 'UNDER_REVIEW', 'PREPARED', 'SENT', 'NEGOTIATION', 'ACCEPTED', 'REJECTED', 'EXPIRED')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Quotation Items
CREATE TABLE IF NOT EXISTS quotation_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quotation_id UUID NOT NULL REFERENCES quotations(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  batch_id UUID REFERENCES product_batches(id),
  quantity_kg INT NOT NULL,
  admin_price_per_kg NUMERIC(10, 2),
  subtotal NUMERIC(10, 2)
);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sample_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Buyers can view own samples" ON sample_requests FOR SELECT USING (auth.uid() = buyer_id);
CREATE POLICY "Buyers can view own quotes" ON quotations FOR SELECT USING (auth.uid() = buyer_id);
