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
          <div className="h-96 glass rounded-2xl animate-pulse bg-navy-950/20 backdrop-blur-md" />
        </div>
      </section>
    );
  }

  const orderedServices = [
    services.find(s => s.slug === 'mvp') || services[0],
    services.find(s => s.slug === 'dynamic') || services[1],
    services.find(s => s.slug === 'saas') || services[2]
  ].filter(Boolean) as Service[];

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
      
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-navy-600/10 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION - Bayangan hitam dihapus & teks diubah ke OUR SERVICES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center mb-16 z-10 flex flex-col items-center"
        >
          <span className="badge mb-4 bg-black/60 border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] text-white backdrop-blur-md shadow-lg">
            OUR SERVICES
          </span>

          <h2 className="section-title text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-4">
            Choose the <span className="bg-gradient-to-r from-white via-slate-200 to-steel-300 bg-clip-text text-transparent">Perfect Tier</span>
          </h2>

          <p className="text-slate-100 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] px-4">
            Three flexible service tiers — from conversion-focused landing pages to 
            production-ready SaaS platforms built to scale.
          </p>
        </motion.div>

        {/* 3-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {orderedServices.map((service, idx) => {
            const isFeatured = service.slug === 'dynamic';
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="flex flex-col h-full relative"
              >
                <div
                  className={`relative flex-1 rounded-2xl p-6 lg:p-8 overflow-hidden transition-all duration-500 flex flex-col justify-between
                             backdrop-blur-xl border shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:-translate-y-1.5
                             ${isFeatured 
                               ? 'bg-gradient-to-b from-navy-900/70 to-navy-950/70 border-portal-mid/40 shadow-[0_0_40px_rgba(0,229,255,0.15)] ring-1 ring-portal-mid/20 scale-102 lg:scale-105 z-20' 
                               : 'bg-navy-950/45 border-white/10 hover:border-white/20 z-10'
                             }`}
                >
                  
                  {service.badge && (
                    <div className={`absolute top-5 right-5 flex items-center gap-1 px-3 py-1 rounded-full border backdrop-blur-xs z-20
                                   ${isFeatured 
                                     ? 'bg-portal-mid/20 border-portal-mid/40 text-portal-glow' 
                                     : 'bg-white/5 border-white/10 text-steel-300'
                                   }`}>
                      <Star size={11} className={isFeatured ? 'text-portal-glow fill-portal-glow' : 'text-steel-400'} />
                      <span className="text-[11px] font-display font-bold tracking-wide uppercase">
                        {service.badge === 'Terlaris' || service.badge === 'Best Value' ? 'Best Value' : 'Premium'}
                      </span>
                    </div>
                  )}

                  <div className="absolute -inset-1 bg-gradient-to-br from-white/0 via-white/0 to-portal-mid/0 group-hover:from-white/5 group-hover:to-portal-mid/5 rounded-2xl transition-all duration-500 pointer-events-none" />

                  <div className="relative w-full flex flex-col z-10">
                    <h3 className={`font-display font-bold text-xl lg:text-2xl mb-2 tracking-tight
                                   ${isFeatured ? 'text-portal-bright' : 'text-white'}`}>
                      {service.slug === 'mvp' ? 'MVP Landing Page' : service.slug === 'dynamic' ? 'Dynamic Web App' : 'Full-Stack SaaS Product'}
                    </h3>
                    
                    <p className="text-steel-200/90 text-xs sm:text-sm leading-relaxed font-normal min-h-[44px] mb-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      {service.deskripsi}
                    </p>

                    <div className="border-t border-white/5 my-2" />

                    <div className="flex items-baseline gap-1 py-3 mb-4">
                      <span className="font-display font-extrabold text-3xl lg:text-4xl text-white tracking-tight drop-shadow-[0_2px_10px_rgba(255,255,255,0.05)]">
                        ${service.harga.toLocaleString()}
                      </span>
                      <span className="text-xs text-steel-400 font-medium">/project</span>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {service.fitur.map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-steel-200 drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
                          <Check size={14} className={`shrink-0 mt-0.5 ${isFeatured ? 'text-portal-glow' : 'text-portal-mid'}`} />
                          <span className="font-normal leading-tight">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative w-full z-10 mt-auto">
                    <button
                      onClick={() => onSelectPackage(service.slug)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-300 group/btn shadow-md
                        ${isFeatured
                          ? 'bg-gradient-to-r from-portal-mid to-steel-500 border-portal-bright/30 text-white font-bold shadow-[0_4px_20px_rgba(0,229,255,0.3)] hover:brightness-110'
                          : 'bg-white/5 border-white/10 text-steel-100 hover:bg-white/10 hover:border-white/20'
                        }`}
                    >
                      <span className="text-xs sm:text-sm font-display font-semibold tracking-wide">Choose This Plan</span>
                      <ArrowUpRight size={15} className="transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 px-4"
        >
          <div className="inline-flex items-center justify-center gap-3 bg-black/40 border border-white/10 px-6 py-3 rounded-full backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
            <Sparkles size={16} className="text-portal-glow shrink-0" />
            <span className="text-sm text-slate-200 font-medium whitespace-nowrap">
              All tiers include premium hosting setup, custom domain config, and full production SEO optimization.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}