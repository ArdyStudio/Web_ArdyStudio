import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type OrderStatus = 'new' | 'confirmed' | 'in_progress' | 'delivered' | 'completed';
export type PackageSlug = 'mvp' | 'dynamic' | 'saas';

export interface Order {
  id: string;
  nama: string;
  nama_perusahaan: string | null;
  alamat: string;
  email: string;
  no_telepon: string;
  tanggal_pesan: string;
  tanggal_deadline: string;
  paket_dipilih: PackageSlug;
  catatan_tambahan: string | null;
  status: OrderStatus;
  created_at: string;
}

export interface Service {
  id: string;
  nama_paket: string;
  slug: PackageSlug;
  harga: number;
  deskripsi: string;
  fitur: string[];
  badge: string | null;
  urutan_tampil: number;
  created_at: string;
}

export const ORDER_STATUSES: { value: OrderStatus; label: string; color: string }[] = [
  { value: 'new', label: 'New', color: 'bg-steel-500/20 text-steel-200 border-steel-400/30' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-blue-500/20 text-blue-300 border-blue-400/30' },
  { value: 'in_progress', label: 'In Progress', color: 'bg-amber-500/20 text-amber-300 border-amber-400/30' },
  { value: 'delivered', label: 'Delivered', color: 'bg-teal-500/20 text-teal-300 border-teal-400/30' },
  { value: 'completed', label: 'Completed', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' },
];

export const PACKAGE_LABELS: Record<PackageSlug, string> = {
  mvp: 'MVP Landing Page',
  dynamic: 'Dynamic Web App',
  saas: 'Full-Stack SaaS Product',
};
