import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, ArrowUpRight, Sparkles } from 'lucide-react';
import { supabase, type Service, type PackageSlug } from '../../lib/supabaseClient';

interface ServicesBentoProps {
  onSelectPackage: (slug: PackageSlug) => void;
}

export default function ServicesBento({ onSelectPackage }: ServicesBentoProps) {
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
      <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="h-96 glass rounded-2xl animate-pulse" />
        </div>
      </section>
    );
  }

  // Bento layout — services[1] is the big card (2x2)
  const bentoClasses = [
    'lg:col-span-1 lg:row-span-1', // MVP — small
    'lg:col-span-2 lg:row-span-2', // Dynamic — big
    'lg:col-span-1 lg:row-span-1', // SaaS — small
  ];

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="badge mb-4">Our Services</span>
          <h2 className="section-title text-3xl sm:text-5xl text-gradient-bright mb-4">
            Pilih paket yang sesuai
          </h2>
          <p className="text-steel-300 max-w-2xl mx-auto">
            Tiga tier layanan fleksibel — dari landing page cepat hingga produk
            SaaS lengkap siap diluncurkan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:auto-rows-[280px] gap-4 lg:gap-5">
          {services.map((service, idx) => {
            const isBig = service.slug === 'dynamic';
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`${bentoClasses[idx] || ''} group relative`}
              >
                <div
                  className={`relative h-full glass rounded-2xl p-6 lg:p-8 overflow-hidden transition-all duration-500 hover:shadow-glass-hover hover:-translate-y-1 ${
                    isBig ? 'glass-lighter glow-border' : ''
                  }`}
                >
                  {/* Badge */}
                  {service.badge && (
                    <div className="absolute top-5 right-5 flex items-center gap-1 px-3 py-1 rounded-full bg-portal-mid/15 border border-portal-mid/30">
                      <Star size={12} className="text-portal-glow fill-portal-glow" />
                      <span className="text-xs font-display font-semibold text-portal-glow">
                        {service.badge}
                      </span>
                    </div>
                  )}

                  {/* Glow effect on hover */}
                  <div className="absolute -inset-1 bg-gradient-to-br from-steel-600/0 via-steel-600/0 to-portal-mid/0 group-hover:from-steel-600/10 group-hover:to-portal-mid/10 rounded-2xl transition-all duration-500 pointer-events-none" />

                  <div className="relative h-full flex flex-col">
                    <div>
                      <h3 className={`font-display font-bold ${isBig ? 'text-2xl lg:text-3xl' : 'text-xl'} text-portal-bright mb-2`}>
                        {service.nama_paket}
                      </h3>
                      <p className={`text-steel-300 ${isBig ? 'text-base' : 'text-sm'} mb-4 leading-relaxed`}>
                        {service.deskripsi}
                      </p>
                    </div>

                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="font-display font-extrabold text-3xl lg:text-4xl text-gradient-bright">
                        ${service.harga.toLocaleString()}
                      </span>
                      <span className="text-sm text-steel-400">/project</span>
                    </div>

                    <ul className={`space-y-2 ${isBig ? 'flex-1' : 'flex-1'} mb-5`}>
                      {service.fitur.slice(0, isBig ? undefined : 4).map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-steel-200">
                          <Check size={16} className="text-portal-mid shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                      {!isBig && service.fitur.length > 4 && (
                        <li className="text-xs text-steel-400 pl-6">
                          +{service.fitur.length - 4} fitur lainnya
                        </li>
                      )}
                    </ul>

                    <button
                      onClick={() => onSelectPackage(service.slug)}
                      className={`mt-auto flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all duration-300 group/btn ${
                        isBig
                          ? 'bg-gradient-to-r from-navy-400 to-steel-500 border-steel-300/20 text-portal-bright hover:from-steel-500 hover:to-steel-400'
                          : 'border-steel-300/20 text-steel-200 hover:bg-steel-600/15 hover:border-steel-300/35'
                      }`}
                    >
                      <span className="text-sm font-display font-semibold">Pilih Paket</span>
                      <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-sm text-steel-400 flex items-center justify-center gap-2">
            <Sparkles size={14} />
            Semua paket termasuk hosting setup, domain config, dan optimasi performa
          </p>
        </motion.div>
      </div>
    </section>
  );
}
