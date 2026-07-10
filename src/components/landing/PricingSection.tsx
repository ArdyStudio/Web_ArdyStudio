import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { supabase, type Service, type PackageSlug } from '../../lib/supabaseClient';

interface PricingSectionProps {
  onSelectPackage: (slug: PackageSlug) => void;
}

export default function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('services')
      .select('*')
      .order('urutan_tampil', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data) setServices(data as Service[]);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-96 glass rounded-2xl animate-pulse" />
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="badge mb-4">Pricing</span>
          <h2 className="section-title text-3xl sm:text-5xl text-gradient-bright mb-4">
            Perbandingan paket detail
          </h2>
          <p className="text-steel-300 max-w-2xl mx-auto">
            Pilih dengan tenang — semua paket bisa diupgrade kapan saja.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-start">
          {services.map((service, idx) => {
            const isFeatured = service.slug === 'dynamic';
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1 }}
                className={`relative ${isFeatured ? 'lg:-mt-4 lg:mb-4' : ''}`}
              >
                <div
                  className={`relative h-full rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1 ${
                    isFeatured
                      ? 'glass-lighter glow-border shadow-glass-hover'
                      : 'glass hover:shadow-glass-hover'
                  }`}
                >
                  {service.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-navy-400 to-steel-500 text-xs font-display font-bold text-portal-bright shadow-glow-sm whitespace-nowrap">
                      {service.badge}
                    </div>
                  )}

                  <h3 className="font-display font-bold text-xl text-portal-bright mb-1">
                    {service.nama_paket}
                  </h3>
                  <p className="text-sm text-steel-300 mb-5 leading-relaxed min-h-[40px]">
                    {service.deskripsi}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-steel-300/10">
                    <span className="font-display font-extrabold text-4xl text-gradient-bright">
                      ${service.harga.toLocaleString()}
                    </span>
                    <span className="text-sm text-steel-400">/project</span>
                  </div>

                  <ul className="space-y-3 mb-7">
                    {service.fitur.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-steel-200">
                        <div className="shrink-0 w-5 h-5 rounded-full bg-portal-mid/15 flex items-center justify-center mt-0.5">
                          <Check size={12} className="text-portal-glow" />
                        </div>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => onSelectPackage(service.slug)}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-300 group ${
                      isFeatured
                        ? 'bg-gradient-to-r from-navy-400 to-steel-500 text-portal-bright hover:from-steel-500 hover:to-steel-400 shadow-glow-sm hover:shadow-glow-md'
                        : 'border border-steel-300/20 text-steel-200 hover:bg-steel-600/15 hover:border-steel-300/35'
                    }`}
                  >
                    Pilih {service.nama_paket}
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
