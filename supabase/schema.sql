-- ============================================================================
-- Tiệm Sâm Nhà Bu — Supabase Database Schema, RLS Policies & Storage Setup
-- Chạy toàn bộ file này trong Supabase SQL Editor
-- ============================================================================

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Tables
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  ingredients TEXT NOT NULL DEFAULT '',
  video_url TEXT,
  price NUMERIC(12, 0) NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  is_thumbnail BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admin_activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES public.admins(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_products_category_id ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_product_images_product_id ON public.product_images(product_id);

-- Auto-update updated_at trigger for products
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Helper function: check if current authenticated user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admins WHERE user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- ============================================================================
-- 3. Row Level Security (RLS)
-- ============================================================================

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_activity_logs ENABLE ROW LEVEL SECURITY;

-- categories policies
CREATE POLICY "Public can view active categories"
  ON public.categories FOR SELECT
  USING (is_active = true OR public.is_admin());

CREATE POLICY "Admins can insert categories"
  ON public.categories FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update categories"
  ON public.categories FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete categories"
  ON public.categories FOR DELETE
  USING (public.is_admin());

-- products policies
CREATE POLICY "Public can view active products"
  ON public.products FOR SELECT
  USING (is_active = true OR public.is_admin());

CREATE POLICY "Admins can insert products"
  ON public.products FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update products"
  ON public.products FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete products"
  ON public.products FOR DELETE
  USING (public.is_admin());

-- product_images policies
CREATE POLICY "Public can view images of active products"
  ON public.product_images FOR SELECT
  USING (
    public.is_admin()
    OR EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_images.product_id AND p.is_active = true
    )
  );

CREATE POLICY "Admins can insert product images"
  ON public.product_images FOR INSERT
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update product images"
  ON public.product_images FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete product images"
  ON public.product_images FOR DELETE
  USING (public.is_admin());

-- admins policies
CREATE POLICY "Admins can view own admin record"
  ON public.admins FOR SELECT
  USING (auth.uid() = user_id);

-- admin_activity_logs policies
CREATE POLICY "Admins can view activity logs"
  ON public.admin_activity_logs FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can insert activity logs"
  ON public.admin_activity_logs FOR INSERT
  WITH CHECK (public.is_admin());

-- ============================================================================
-- 4. Storage Bucket: product-images
-- ============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

CREATE POLICY "Admins can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

CREATE POLICY "Admins can update product images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'product-images' AND public.is_admin());

CREATE POLICY "Admins can delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'product-images' AND public.is_admin());

-- ============================================================================
-- 5. Seed Initial Data (Menu Tiệm Sâm Nhà Bu)
-- ============================================================================

INSERT INTO public.categories (name, slug, description, is_active, sort_order)
VALUES
  ('Chè dưỡng nhan', 'che-duong-nhan', 'Chè dưỡng nhan nấu từ thảo mộc tự nhiên, thanh mát và bổ dưỡng.', true, 1),
  ('Nước sâm', 'nuoc-sam', 'Nước sâm thảo mộc nấu thủ công giải nhiệt mỗi ngày.', true, 2),
  ('Nước mát', 'nuoc-mat', 'Các loại nước mát thảo mộc giải nhiệt.', true, 3)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.products (category_id, name, slug, description, ingredients, price, is_active, is_featured, sort_order)
VALUES
  (
    (SELECT id FROM public.categories WHERE slug = 'che-duong-nhan'),
    'Chè dưỡng nhan',
    'che-duong-nhan',
    'Chè dưỡng nhan Nhà Bu được hầm kỹ từ 12 vị thảo mộc tuyển chọn, vị ngọt thanh tự nhiên từ đường phèn.',
    'Tuyết yến, nhựa đào, bồ mễ, kỷ tử đỏ, táo đỏ thái lát, long nhãn, hạt sen, nấm tuyết, hạt chia, đường phèn.',
    20000, true, true, 1
  ),
  (
    (SELECT id FROM public.categories WHERE slug = 'nuoc-sam'),
    'Sâm bí đao',
    'sam-bi-dao',
    'Nước sâm bí đao đậm vị thảo mộc truyền thống, thơm dịu mùi lá dứa và thục địa.',
    'Bí đao già, la hán quả, thục địa, lá dứa tươi, mía lau, đường phèn.',
    12000, true, true, 2
  ),
  (
    (SELECT id FROM public.categories WHERE slug = 'nuoc-sam'),
    'Sâm rong biển',
    'sam-rong-bien',
    'Sâm rong biển mát lành, kết hợp rong biển khô tự nhiên cùng các vị thảo mộc thanh nhiệt.',
    'Rong biển khô, mía lau, rễ tranh, lá dứa, đường phèn thanh nhẹ.',
    12000, true, true, 3
  ),
  (
    (SELECT id FROM public.categories WHERE slug = 'nuoc-sam'),
    'Sâm bông cúc',
    'sam-bong-cuc',
    'Hương bông cúc vàng thoang thoảng dịu nhẹ, vị ngọt thanh dễ uống, mát gan và dễ ngủ.',
    'Bông cúc vàng sấy khô, kỷ tử, táo đỏ, cỏ ngọt, đường phèn.',
    12000, true, true, 4
  )
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- HƯỚNG DẪN TẠO TÀI KHOẢN ADMIN ĐẦU TIÊN:
-- 1. Vào Supabase Dashboard > Authentication > Users > Add user (Email + Password)
-- 2. Copy User UID vừa tạo và chạy câu lệnh dưới đây:
--    INSERT INTO public.admins (user_id) VALUES ('PASTE_USER_UUID_HERE');
-- ============================================================================
