import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { CheckCircle2, Send, Loader2 } from 'lucide-react';
import { supabase, type Service, type PackageSlug } from '../../lib/supabaseClient';
import { FormField, TextAreaField } from '../ui/FormField';
import toast from 'react-hot-toast';

const schema = z.object({
  nama: z.string().min(2, 'Nama minimal 2 karakter'),
  nama_perusahaan: z.string().optional(),
  alamat: z.string().min(5, 'Alamat minimal 5 karakter'),
  email: z.string().email('Format email tidak valid'),
  no_telepon: z.string().min(8, 'Nomor telepon minimal 8 digit'),
  tanggal_deadline: z.string().min(1, 'Pilih tanggal deadline'),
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

  const {
    register, handleSubmit, watch, setValue, reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { paket_dipilih: initialPackage || 'mvp', terms: false },
  });

  const selectedPaket = watch('paket_dipilih');

  useEffect(() => {
    supabase.from('services').select('*').order('urutan_tampil', { ascending: true })
      .then(({ data, error }) => { if (!error && data) setServices(data as Service[]); });
  }, []);

  useEffect(() => {
    if (initialPackage) { setValue('paket_dipilih', initialPackage); onPackageConsumed?.(); }
  }, [initialPackage, setValue, onPackageConsumed]);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    const { error } = await supabase.from('orders').insert({
      nama: data.nama,
      nama_perusahaan: data.nama_perusahaan || null,
      alamat: data.alamat,
      email: data.email,
      no_telepon: data.no_telepon,
      tanggal_pesan: new Date().toISOString().split('T')[0],
      tanggal_deadline: data.tanggal_deadline,
      paket_dipilih: data.paket_dipilih,
      catatan_tambahan: data.catatan_tambahan || null,
      status: 'new',
    });

    if (error) { setSubmitting(false); toast.error('Gagal mengirim pesanan.'); return; }
    setSubmitting(false); setSuccess(true); toast.success('Pesanan berhasil dikirim!'); reset();
  };

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 lg:p-12 text-center max-w-2xl mx-auto shadow-2xl"
      >
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <CheckCircle2 size={40} className="text-emerald-400" />
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-3">Pesanan Anda telah diterima!</h3>
        <p className="text-steel-200/90 mb-8">Tim ArdyStudio akan menghubungi Anda dalam 1x24 jam untuk konfirmasi lebih lanjut.</p>
        <button onClick={() => setSuccess(false)} className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all text-white text-sm font-semibold">
          Kirim Pesanan Lain
        </button>
      </motion.div>
    );
  }

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="badge mb-4 bg-black/60 border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] text-white backdrop-blur-md shadow-lg">
            Order Now
          </span>
          <h2 className="section-title text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-4">
            Start <span className="bg-gradient-to-r from-white via-slate-200 to-steel-300 bg-clip-text text-transparent">Your Project</span>
          </h2>
          <p className="text-slate-100 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] px-4">
            Fill out the form below and our team will contact you shortly.
          </p>
        </motion.div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-6 lg:p-8 space-y-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Full Name" required error={errors.nama?.message} {...register('nama')} />
            <FormField label="Company Name" {...register('nama_perusahaan')} />
          </div>

          <FormField label="Address" required error={errors.alamat?.message} {...register('alamat')} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Email" required type="email" error={errors.email?.message} {...register('email')} />
            <FormField label="Phone Number" required error={errors.no_telepon?.message} {...register('no_telepon')} />
          </div>

          <FormField label="Target Deadline" required type="date" error={errors.tanggal_deadline?.message} {...register('tanggal_deadline')} />

          <div className="space-y-3">
            <label className="block text-sm font-medium text-white">Pilihan Paket <span className="text-steel-400">*</span></label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {services.map((s) => (
                <label key={s.id} className={`cursor-pointer rounded-xl border p-4 transition-all duration-200 ${selectedPaket === s.slug ? 'border-white/30 bg-white/10' : 'border-white/10 bg-white/5 hover:border-white/20'}`}>
                  <input type="radio" value={s.slug} className="sr-only" {...register('paket_dipilih')} />
                  <div className="text-sm font-bold text-white">{s.nama_paket}</div>
                  <div className="text-lg font-extrabold text-portal-mid mt-1">${s.harga.toLocaleString()}</div>
                </label>
              ))}
            </div>
          </div>

          <TextAreaField label="Catatan Tambahan" placeholder="Ceritakan kebutuhan proyek Anda..." rows={3} {...register('catatan_tambahan')} />

          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5" {...register('terms')} />
            <span className="text-sm text-steel-200">Saya menyetujui ketentuan kerja ArdyStudio.</span>
          </label>
          {errors.terms && <p className="text-xs text-red-400">{errors.terms.message}</p>}

          <button type="submit" disabled={submitting} className="w-full py-3.5 rounded-xl bg-white text-navy-950 font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
            {submitting ? <Loader2 className="animate-spin" /> : <>Kirim Pesanan <Send size={18} /></>}
          </button>
        </form>
      </div>
    </section>
  );
}