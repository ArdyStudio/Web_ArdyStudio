import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { CheckCircle2, Send, Loader2, ShieldCheck } from 'lucide-react';
import { supabase, type Service, type PackageSlug } from '../../lib/supabaseClient';
import { FormField, TextAreaField } from '../ui/FormField';
import toast from 'react-hot-toast';

const schema = z.object({
  nama: z.string().min(2, 'Nama minimal 2 karakter'),
  nama_perusahaan: z.string().optional(),
  alamat: z.string().min(5, 'Alamat minimal 5 karakter'),
  email: z.string().email('Format email tidak valid'),
  no_telepon: z.string().min(8, 'Nomor telepon minimal 8 digit'),
  tanggal_deadline: z.string().refine((val) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const min = new Date(today);
    min.setDate(min.getDate() + 3);
    const picked = new Date(val);
    picked.setHours(0, 0, 0, 0);
    return picked >= min;
  }, 'Deadline minimal H+3 dari hari ini'),
  paket_dipilih: z.enum(['mvp', 'dynamic', 'saas']),
  catatan_tambahan: z.string().optional(),
  terms: z.boolean().refine((v) => v, 'Anda harus menyetujui ketentuan'),
});

type FormData = z.infer<typeof schema>;

interface OrderFormProps {
  initialPackage?: PackageSlug | null;
  onPackageConsumed?: () => void;
}

export default function OrderForm({ initialPackage, onPackageConsumed }: OrderFormProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const minDeadline = new Date();
  minDeadline.setDate(minDeadline.getDate() + 3);
  const minDeadlineStr = minDeadline.toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      paket_dipilih: initialPackage || 'mvp',
      terms: false,
    },
  });

  const selectedPaket = watch('paket_dipilih');

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .order('urutan_tampil', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data) setServices(data as Service[]);
      });
  }, []);

  useEffect(() => {
    if (initialPackage) {
      setValue('paket_dipilih', initialPackage);
      onPackageConsumed?.();
    }
  }, [initialPackage, setValue, onPackageConsumed]);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    const { data: inserted, error } = await supabase
      .from('orders')
      .insert({
        nama: data.nama,
        nama_perusahaan: data.nama_perusahaan || null,
        alamat: data.alamat,
        email: data.email,
        no_telepon: data.no_telepon,
        tanggal_pesan: today,
        tanggal_deadline: data.tanggal_deadline,
        paket_dipilih: data.paket_dipilih,
        catatan_tambahan: data.catatan_tambahan || null,
        status: 'new',
      })
      .select('id')
      .maybeSingle();

    if (error || !inserted) {
      setSubmitting(false);
      toast.error('Gagal mengirim pesanan. Silakan coba lagi.');
      return;
    }

    // Fire-and-forget notification trigger
    try {
      const fnUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-order-notification`;
      await fetch(fnUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ orderId: inserted.id }),
      });
    } catch {
      // Non-blocking — notification log is best-effort
    }

    setSubmitting(false);
    setSuccess(true);
    toast.success('Pesanan berhasil dikirim!');
    reset();
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-8 lg:p-12 text-center max-w-2xl mx-auto"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/15 flex items-center justify-center">
          <CheckCircle2 size={40} className="text-emerald-400" />
        </div>
        <h3 className="font-display font-bold text-2xl text-portal-bright mb-3">
          Pesanan Anda telah diterima!
        </h3>
        <p className="text-steel-300 mb-6">
          Terima kasih! Tim ArdyStudio akan menghubungi Anda dalam 1x24 jam
          via email atau WhatsApp untuk konfirmasi dan langkah selanjutnya.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="btn-ghost"
        >
          Kirim Pesanan Lain
        </button>
      </motion.div>
    );
  }

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="badge mb-4">Order Now</span>
          <h2 className="section-title text-3xl sm:text-5xl text-gradient-bright mb-4">
            Mulai proyek Anda
          </h2>
          <p className="text-steel-300">
            Isi form di bawah dan tim kami akan segera menghubungi Anda.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-6 lg:p-8 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Nama Lengkap"
              required
              placeholder="John Doe"
              error={errors.nama?.message}
              {...register('nama')}
            />
            <FormField
              label="Nama Perusahaan"
              placeholder="PT. Contoh (opsional)"
              error={errors.nama_perusahaan?.message}
              {...register('nama_perusahaan')}
            />
          </div>

          <FormField
            label="Alamat"
            required
            placeholder="Jl. Contoh No. 123, Kota"
            error={errors.alamat?.message}
            {...register('alamat')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Email"
              required
              type="email"
              placeholder="email@example.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <FormField
              label="No. Telepon / WhatsApp"
              required
              placeholder="0812xxxxxxx"
              error={errors.no_telepon?.message}
              {...register('no_telepon')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Tanggal Pesan"
              value={today}
              readOnly
              hint="Otomatis terisi hari ini"
              className="opacity-70 cursor-not-allowed"
            />
            <FormField
              label="Tanggal Deadline"
              required
              type="date"
              min={minDeadlineStr}
              error={errors.tanggal_deadline?.message}
              hint="Minimal H+3 dari hari ini"
              {...register('tanggal_deadline')}
            />
          </div>

          {/* Package selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-steel-200">
              Pilihan Paket <span className="text-steel-400">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {services.map((s) => (
                <label
                  key={s.id}
                  className={`relative cursor-pointer rounded-xl border p-4 transition-all duration-200 ${
                    selectedPaket === s.slug
                      ? 'border-portal-mid/50 bg-portal-mid/10 shadow-glow-sm'
                      : 'border-steel-300/15 bg-navy-850/40 hover:border-steel-300/30'
                  }`}
                >
                  <input
                    type="radio"
                    value={s.slug}
                    className="sr-only"
                    {...register('paket_dipilih')}
                  />
                  <div className="text-sm font-display font-bold text-portal-bright">
                    {s.nama_paket}
                  </div>
                  <div className="text-lg font-display font-extrabold text-gradient-bright mt-1">
                    ${s.harga.toLocaleString()}
                  </div>
                  {s.badge && (
                    <div className="text-xs text-portal-glow mt-1">{s.badge}</div>
                  )}
                </label>
              ))}
            </div>
            {errors.paket_dipilih?.message && (
              <p className="text-xs text-red-400">{errors.paket_dipilih.message}</p>
            )}
          </div>

          <TextAreaField
            label="Catatan Tambahan"
            placeholder="Kebutuhan khusus, referensi, fitur tambahan (opsional)"
            rows={3}
            error={errors.catatan_tambahan?.message}
            {...register('catatan_tambahan')}
          />

          {/* Terms checkbox */}
          <div className="space-y-1">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 w-4 h-4 rounded accent-steel-400"
                {...register('terms')}
              />
              <span className="text-sm text-steel-200">
                Saya menyetujui ketentuan kerja ArdyStudio, termasuk pembayaran
                50% di muka dan 50% setelah delivery.
              </span>
            </label>
            {errors.terms?.message && (
              <p className="text-xs text-red-400">{errors.terms.message}</p>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2">
            <ShieldCheck size={16} className="text-steel-400" />
            <span className="text-xs text-steel-400">
              Data Anda aman. Kami tidak membagikan info ke pihak ketiga.
            </span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full text-base group disabled:opacity-60"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <Loader2 size={18} className="animate-spin" />
                Mengirim...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Kirim Pesanan
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
