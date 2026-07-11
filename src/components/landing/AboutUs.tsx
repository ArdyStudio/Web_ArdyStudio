import { motion } from 'framer-motion';
import { User, Brain, Code, Sparkles, GraduationCap, LayoutGrid } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about-us" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-transparent">
      
      {/* Efek Glow Latar Belakang (Sama dengan ServiceBento) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-navy-600/10 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* HEADER SECTION - Konsisten dengan ServiceBento */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center mb-16 z-10 flex flex-col items-center"
        >
          <span className="badge mb-4 bg-black/60 border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] text-white backdrop-blur-md shadow-lg">
            About Us
          </span>

          <h2 className="section-title text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] mb-4">
            Ardy<span className="bg-gradient-to-r from-white via-slate-200 to-steel-300 bg-clip-text text-transparent">Studio Web Dev</span>
          </h2>

          <p className="text-slate-100 max-w-2xl mx-auto text-sm sm:text-base font-medium leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] px-4">
            Ready To Be Your AI-Native Web Dev.
          </p>
        </motion.div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Main Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 flex flex-col justify-center shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <User className="text-portal-mid" size={24} />
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <GraduationCap className="text-portal-mid" size={24} />
              </div>
            </div>
            <h3 className="font-display font-bold text-2xl text-white mb-4 tracking-tight">
              Engineering Precision Meets AI Velocity
            </h3>
            <p className="text-steel-200/90 leading-relaxed font-normal text-sm sm:text-base drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
              As a Bachelor of Informatics Engineering, I architect systems where performance meets elegance. 
              While I leverage AI to accelerate the build, my foundation in formal computer science ensures 
              that your application is not just fast—it is structured, secure, and production-grade.
            </p>
          </motion.div>

          {/* Feature Grid */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex-1 bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            >
              <Brain className="text-portal-mid mb-4" size={28} />
              <h4 className="font-display font-bold text-white mb-1">AI-Powered Logic</h4>
              <p className="text-steel-400 text-sm">Adaptive & optimized workflows.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex-1 bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            >
              <Code className="text-portal-mid mb-4" size={28} />
              <h4 className="font-display font-bold text-white mb-1">Engineering Rigor</h4>
              <p className="text-steel-400 text-sm">Clean, modular & secure code.</p>
            </motion.div>
          </div>

          {/* Footer Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:col-span-3 bg-navy-950/45 border border-white/10 backdrop-blur-xl rounded-2xl p-8 flex items-center gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
          >
            <LayoutGrid className="text-portal-glow flex-shrink-0" size={32} />
            <div>
              <h4 className="font-display font-bold text-white mb-1">Future-Ready Architecture</h4>
              <p className="text-steel-200/90 text-sm sm:text-base">
                My academic background guarantees that your product maintains technical integrity 
                even as it scales within a high-performance production environment.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}