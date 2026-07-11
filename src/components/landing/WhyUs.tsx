import { motion } from 'framer-motion';
import { Gauge, Layers3, Headset, ShieldCheck, GitBranch, Clock } from 'lucide-react';

const features = [
  { icon: Gauge, title: 'Lightning Performance', desc: 'Load time < 2.5s, asset optimization, lazy loading, and Core Web Vitals.', span: 'lg:col-span-2' },
  { icon: Layers3, title: 'Modern Tech Stack', desc: 'Built with React, Vite, Tailwind, and Supabase.', span: '' },
  { icon: GitBranch, title: 'Version Control', desc: 'Full transparency via Git — history tracked and documented.', span: '' },
  { icon: ShieldCheck, title: 'Secure & Scalable', desc: 'RLS policies, Auth, and architecture ready to scale without rewrite.', span: 'lg:col-span-2' },
  { icon: Headset, title: 'Full Support', desc: 'Complimentary consultation, design revisions, and post-launch assistance.', span: 'lg:col-span-2' },
  { icon: Clock, title: 'On-Time Delivery', desc: 'Respecting your deadlines with real-time progress tracking.', span: '' },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
      
      {/* Efek Glow Latar Belakang */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-navy-600/10 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center mb-16 z-10 flex flex-col items-center"
        >
          <span className="badge mb-4 bg-black/60 border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] text-white backdrop-blur-md shadow-lg">
            Why Ardy|Studio
          </span>
          <h2 className="section-title text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-4">
            More than Just<span className="bg-gradient-to-r from-white via-slate-200 to-steel-300 bg-clip-text text-transparent">Visual Appeal</span>
          </h2>
          <p className="text-slate-100 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] px-4">
            We build with a solid foundation — engineered for speed, security, and long-term maintainability.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              className={`${f.span} group`}
            >
              <div className="h-full bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 hover:border-white/20 transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:-translate-y-1.5">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <f.icon size={24} className="text-portal-mid" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white mb-1.5 tracking-tight">
                      {f.title}
                    </h3>
                    <p className="text-sm text-steel-200/90 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                      {f.desc}
                    </p>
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