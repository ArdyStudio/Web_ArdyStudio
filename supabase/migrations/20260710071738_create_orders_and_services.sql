/*
# ArdyStudio — Create orders and services tables

1. New Tables
   - `orders`: stores all client orders with personal info, chosen package, deadline, and status
   - `services`: stores the 3 service packages (MVP, Dynamic, SaaS), editable from CMS

2. Security
   - `orders`: RLS enabled; anon/authenticated can INSERT only; authenticated users (admin) get full CRUD
   - `services`: RLS enabled; anon/authenticated can SELECT; only authenticated can INSERT/UPDATE/DELETE

3. Notes
   - orders.status default is 'new'
   - orders.tanggal_deadline must be >= tanggal_pesan + 3 days (enforced at app layer and check constraint)
   - services.fitur stored as jsonb array of strings
*/

-- ORDERS TABLE
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama text NOT NULL,
  nama_perusahaan text,
  alamat text NOT NULL,
  email text NOT NULL,
  no_telepon text NOT NULL,
  tanggal_pesan date NOT NULL DEFAULT CURRENT_DATE,
  tanggal_deadline date NOT NULL,
  paket_dipilih text NOT NULL CHECK (paket_dipilih IN ('mvp', 'dynamic', 'saas')),
  catatan_tambahan text,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'in_progress', 'delivered', 'completed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT deadline_min_h3 CHECK (tanggal_deadline >= tanggal_pesan + INTERVAL '3 days')
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_orders" ON orders;
CREATE POLICY "admin_select_orders" ON orders FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_orders" ON orders;
CREATE POLICY "admin_update_orders" ON orders FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_orders" ON orders;
CREATE POLICY "admin_delete_orders" ON orders FOR DELETE
  TO authenticated USING (true);

-- SERVICES TABLE
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nama_paket text NOT NULL,
  slug text NOT NULL UNIQUE CHECK (slug IN ('mvp', 'dynamic', 'saas')),
  harga numeric NOT NULL,
  deskripsi text NOT NULL,
  fitur jsonb NOT NULL DEFAULT '[]',
  badge text,
  urutan_tampil int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_services" ON services;
CREATE POLICY "public_select_services" ON services FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_services" ON services;
CREATE POLICY "admin_insert_services" ON services FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_update_services" ON services;
CREATE POLICY "admin_update_services" ON services FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_services" ON services;
CREATE POLICY "admin_delete_services" ON services FOR DELETE
  TO authenticated USING (true);

-- SEED default service packages
INSERT INTO services (nama_paket, slug, harga, deskripsi, fitur, badge, urutan_tampil)
VALUES
  (
    'MVP Landing Page',
    'mvp',
    250,
    'Landing page profesional yang cepat dan efektif untuk membangun kehadiran online bisnis Anda.',
    '["Desain custom responsive", "Up to 5 sections", "Contact form terintegrasi", "SEO dasar on-page", "Deploy ke hosting pilihan Anda", "1x revisi desain"]',
    NULL,
    1
  ),
  (
    'Dynamic Web App',
    'dynamic',
    800,
    'Aplikasi web dinamis dengan CMS admin panel untuk mengelola konten secara mandiri tanpa sentuh kode.',
    '["Semua fitur MVP", "Admin CMS dashboard", "Database & backend Supabase", "Auth sistem (login/register)", "Up to 15 halaman", "Real-time data", "3x revisi desain"]',
    'Best Value',
    2
  ),
  (
    'Full-Stack SaaS Product',
    'saas',
    2500,
    'Produk SaaS lengkap siap launch — dari arsitektur database, payment gateway, hingga dashboard analytics.',
    '["Semua fitur Dynamic", "Payment gateway (Stripe/Midtrans)", "Multi-tenant architecture", "Email notifikasi otomatis", "Analytics dashboard", "API documentation", "CI/CD pipeline", "6 bulan support"]',
    'Premium',
    3
  )
ON CONFLICT (slug) DO NOTHING;
