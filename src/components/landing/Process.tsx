import { motion } from 'framer-motion';
import { ClipboardList, CheckCircle2, Code2, PackageCheck } from 'lucide-react';

const steps = [
  { icon: ClipboardList, title: 'Order', desc: 'Select your package and submit your project details via our form.', num: '01' },
  { icon: CheckCircle2, title: 'Confirmation', desc: 'We review your requirements, confirm via email, and send the invoice.', num: '02' },
  { icon: Code2, title: 'Development', desc: 'Iterative design and development with real-time progress tracking.', num: '03' },
  { icon: PackageCheck, title: 'Delivery', desc: 'Final deployment, project handover, and post-launch support.', num: '04' },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
      
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-navy-600/10 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center mb-16 z-10 flex flex-col items-center"
        >
          <span className="badge mb-4 bg-black/60 border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] text-white backdrop-blur-md shadow-lg">
            How It Works
          </span>
          <h2 className="section-title text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-4">
            A <span className="bg-gradient-to-r from-white via-slate-200 to-steel-300 bg-clip-text text-transparent">transparent</span> process
          </h2>
          <p className="text-slate-100 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] px-4">
            From initial idea to final launch — four clear steps, zero surprises.
          </p>
        </motion.div>

        {/* Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group"
            >
              <div className="h-full bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 text-center hover:border-white/20 transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.5)] hover:-translate-y-1.5">
                <div className="relative w-16 h-16 mx-auto mb-6">
                  <div className="w-full h-full rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all">
                    <step.icon size={26} className="text-portal-mid" />
                  </div>
                  {/* Number Badge */}
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-navy-900 border border-white/10 flex items-center justify-center text-[10px] font-bold text-white shadow-xl">
                    {step.num}
                  </div>
                </div>
                
                <h3 className="font-display font-bold text-lg text-white mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-steel-200/90 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}