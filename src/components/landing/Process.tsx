import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle2, Code2, PackageCheck } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Order',
    desc: 'Klien pilih paket dan isi form pemesanan dengan detail proyek.',
    num: '01',
  },
  {
    icon: CheckCircle2,
    title: 'Konfirmasi',
    desc: 'Tim kami review, konfirmasi via WA/email, dan kirim invoice.',
    num: '02',
  },
  {
    icon: Code2,
    title: 'Development',
    desc: 'Desain, development, dan iterasi dengan progress tracking.',
    num: '03',
  },
  {
    icon: PackageCheck,
    title: 'Delivery',
    desc: 'Deploy, handover, dokumentasi, dan support pasca-launch.',
    num: '04',
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="badge mb-4">How It Works</span>
          <h2 className="section-title text-3xl sm:text-5xl text-gradient-bright mb-4">
            Proses yang transparan
          </h2>
          <p className="text-steel-300 max-w-2xl mx-auto">
            Dari ide hingga launch — empat langkah jelas, tanpa kejutan.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-steel-400/30 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.15 }}
                className="relative"
              >
                <div className="glass rounded-2xl p-6 text-center hover:shadow-glass-hover hover:-translate-y-1 transition-all duration-500 h-full">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-navy-400 to-steel-600 shadow-glow-sm" />
                    <div className="relative w-full h-full flex items-center justify-center">
                      <step.icon size={26} className="text-portal-glow" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full glass-darker flex items-center justify-center text-xs font-display font-bold text-steel-300">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-portal-bright mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-steel-300 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
