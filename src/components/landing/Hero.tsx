import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Code2, Layers, Zap } from 'lucide-react';

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const parallax = (depth: number) => ({
    transform: `translate3d(${mousePos.x * depth}px, ${mousePos.y * depth}px, 0)`,
  });

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* BACKGROUND GAMBAR & OVERLAY SOLID DIHAPUS AGAR VIDEO DI BELAKANGNYA TEMBUS */}
      <div className="absolute inset-0 z-0 bg-transparent pointer-events-none">
        {/* Overlay tipis transparan agar teks putih tetap mudah dibaca di atas video */}
        <div className="absolute inset-0 bg-navy-950/40" /> 
      </div>

      {/* Floating decorative elements with parallax */}
      <div className="absolute inset-0 z-10 pointer-events-none" style={parallax(15)}>
        <div className="absolute top-1/4 left-[10%] w-20 h-20 rounded-2xl glass-lighter animate-float flex items-center justify-center shadow-glow-sm">
          <Code2 size={32} className="text-steel-300" />
        </div>
        <div className="absolute top-1/3 right-[12%] w-16 h-16 rounded-full glass-lighter animate-float-delay flex items-center justify-center shadow-glow-sm">
          <Layers size={26} className="text-portal-mid" />
        </div>
        <div className="absolute bottom-1/4 left-[15%] w-14 h-14 rounded-xl glass-lighter animate-float flex items-center justify-center shadow-glow-sm">
          <Zap size={22} className="text-portal-glow" />
        </div>
        <div className="absolute bottom-1/3 right-[18%] w-12 h-12 rounded-lg glass-lighter animate-float-delay flex items-center justify-center shadow-glow-sm">
          <Sparkles size={20} className="text-steel-200" />
        </div>
      </div>

      {/* Animated gradient blobs */}
      <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-steel-600/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-portal-mid/8 blur-[100px] animate-pulse-glow" />
      </div>

      {/* Content */}
      <motion.div
        style={{ y: yContent, opacity }}
        className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-lighter mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-steel-200 tracking-wide">
            Available for new projects — 2026
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-6"
        >
          <span className="text-gradient-bright">Websites that</span>
          <br />
          <span className="text-gradient">demand attention.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-base sm:text-lg text-steel-200 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          ArdyStudio membangun pengalaman web premium dengan desain 3D parallax,
          arsitektur modern, dan performa kelas produksi. Dari landing page
          hingga SaaS produk siap diluncurkan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button onClick={onOrderClick} className="btn-primary lg text-base group">
            <span className="flex items-center gap-2">
              Mulai Proyek Anda
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <a href="#services" className="btn-ghost lg text-base">
            Lihat Paket Layanan
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto mt-16"
        >
          {[
            { value: '50+', label: 'Projects Delivered' },
            { value: '3', label: 'Service Tiers' },
            { value: '100%', label: 'Client Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-2xl sm:text-3xl text-gradient-bright">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-steel-300 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 rounded-full border-2 border-steel-300/30 flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 rounded-full bg-steel-300"
          />
        </div>
      </motion.div>
    </section>
  );
}