import { motion } from 'framer-motion';
import { Gauge, Layers3, Headset, ShieldCheck, GitBranch, Clock } from 'lucide-react';

const features = [
  {
    icon: Gauge,
    title: 'Performa Kilat',
    desc: 'Load time < 2.5s, optimasi asset, lazy loading, dan Core Web Vitals hijau.',
    span: 'lg:col-span-2',
  },
  {
    icon: Layers3,
    title: 'Tech Stack Modern',
    desc: 'React, Vite, Tailwind, Supabase.',
    span: '',
  },
  {
    icon: GitBranch,
    title: 'Version Control',
    desc: 'Setiap proyek dikelola dengan Git — transparansi penuh, history terlacak.',
    span: '',
  },
  {
    icon: ShieldCheck,
    title: 'Aman & Scalable',
    desc: 'RLS policies, auth Supabase, arsitektur siap scale tanpa rewrite.',
    span: 'lg:col-span-2',
  },
  {
    icon: Headset,
    title: 'Dukungan Penuh',
    desc: 'Konsultasi gratis, revisi desain, dan support pasca-launch.',
    span: 'lg:col-span-2',
  },
  {
    icon: Clock,
    title: 'Tepat Waktu',
    desc: 'Deadline yang dihormati, progress tracking real-time.',
    span: '',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="badge mb-4">Why ArdyStudio</span>
          <h2 className="section-title text-3xl sm:text-5xl text-gradient-bright mb-4">
            Bukan sekadar cantik di luar
          </h2>
          <p className="text-steel-300 max-w-2xl mx-auto">
            Kami membangun fondasi yang kokoh — cepat, aman, dan mudah dikelola
            jauh setelah proyek selesai.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.08 }}
              className={`${f.span} group`}
            >
              <div className="h-full glass rounded-2xl p-6 hover:shadow-glass-hover hover:-translate-y-1 transition-all duration-500">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-navy-500 to-steel-600 flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-md transition-all">
                    <f.icon size={22} className="text-portal-glow" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-portal-bright mb-1.5">
                      {f.title}
                    </h3>
                    <p className="text-sm text-steel-300 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
