import { useEffect, useRef, useState } from 'react';

import { motion, useScroll, useTransform } from 'framer-motion';

import { ArrowRight, Sparkles, Code2, Layers, Zap } from 'lucide-react';



interface HeroProps {

  onOrderClick: () => void;

}



export default function Hero({ onOrderClick }: HeroProps) {

  const ref = useRef<HTMLDivElement>(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [tierCount, setTierCount] = useState<number>(3);



  const { scrollYProgress } = useScroll({

    target: ref,

    offset: ['start start', 'end start'],

  });



  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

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

      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent pt-32 pb-12 px-6 md:px-16"

    >

      <div className="absolute inset-0 z-0 bg-transparent pointer-events-none" />



      {/* 1. EFEK ICON MELAYANG (POSISI SUDAH DISIMETRISKAN) */}

      <div className="absolute inset-0 z-10 pointer-events-none" style={parallax(20)}>

        {/* SISI KIRI */}

        <div className="absolute top-[56%] left-[41%] w-9 h-9 rounded-xl glass-lighter animate-float flex items-center justify-center shadow-glow-sm opacity-60">

          <Code2 size={16} className="text-steel-300" />

        </div>

        <div className="absolute top-[64%] left-[42%] w-8 h-8 rounded-lg glass-lighter animate-float flex items-center justify-center shadow-glow-sm opacity-50">

          <Zap size={12} className="text-portal-glow" />

        </div>



        {/* SISI KANAN */}

        <div className="absolute top-[60%] right-[41.5%] w-9 h-9 rounded-full glass-lighter animate-float-delay flex items-center justify-center shadow-glow-sm opacity-50">

          <Layers size={14} className="text-portal-mid" />

        </div>

        <div className="absolute top-[68%] right-[42.5%] w-8 h-8 rounded-lg glass-lighter animate-float-delay flex items-center justify-center shadow-glow-sm opacity-40">

          <Sparkles size={12} className="text-steel-200" />

        </div>

      </div>



      {/* 2. GRID UTAMA */}

      <motion.div

        style={{ y: yContent, opacity }}

        className="relative z-20 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-4 items-center"

      >

       

        {/* SISI KIRI: JUDUL UTAMA (BOLD & TEGAS) */}

        <div className="lg:col-span-5 flex flex-col justify-center text-left max-w-xl">

          <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-[40px] tracking-tight leading-[1.12] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)] mb pl-8">

            <span className="text-gradient-bright bg-gradient-to-r from-white via-steel-100 to-steel-300">ArdyStudio.co</span>

            <br />

            <span className="bg-gradient-to-r from-steel-200 via-slate-300 to-slate-400 bg-clip-text text-transparent">Fullstack Web Dev</span>

            <br />

            <span className="bg-gradient-to-r from-slate-300 to-slate-400 bg-clip-text text-transparent">with AI-Native</span>

          </h1>

         

          {/* STATS AREA */}

          <div className="grid grid-cols-3 justify-between mt-0.1 pt-6 border-t border-white/5 max-w-xs">

            <div className="text-center">

              <div className="font-sans font-bold text-base sm:text-lg text-white">20+</div>

              <div className="text-[10px] text-steel-400 uppercase tracking-widest mt-0.5">Delivered</div>

            </div>



            <div className="text-center">

              <div className="font-sans font-bold text-base sm:text-lg text-white">{tierCount}</div>

              <div className="text-[10px] text-steel-400 uppercase tracking-widest mt-0.5">Tiers</div>

            </div>



            <div className="text-center">

              <div className="font-sans font-bold text-base sm:text-lg text-white">100%</div>

              <div className="text-[10px] text-steel-400 uppercase tracking-widest mt-0.5">Satisfaction</div>

            </div>

          </div>

        </div>



        {/* TENGAH: LORONG VISUAL KOSONG */}

        <div className="hidden lg:block lg:col-span-3 h-full pointer-events-none" />



        {/* SISI KANAN: DESKRIPSI & TOMBOL (FULL ENGLISH) */}

        <div className="lg:col-span-4 flex flex-col justify-center text-left lg:pl-3 max-w-md mr-[20]">

          <p className="text-xs sm:text-sm text-steel-200/90 mb-8 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] font-normal text-justify">

            ArdyStudio crafts premium digital experiences driven by immersive 3D parallax,

            modern architecture, and production-grade performance. From high-converting

            landing pages to launch-ready SaaS products. Let's Build your next project

            with AI-Native Way More Faster, Smarter, and Better.

          </p>



          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full">

            <button onClick={onOrderClick} className="btn-primary md text-xs group shadow-glow-sm px-8 py-3 flex items-center justify-center gap-2 whitespace-nowrap">

              Start Your Project

              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />

            </button>

            <a href="#services" className="btn-ghost md text-xs backdrop-blur-xs px-5 py-3 text-center rounded-xl border border-white/10 hover:bg-white/5 text-steel-200 transition-all whitespace-nowrap">

              Explore Services

            </a>

          </div>

        </div>



      </motion.div>



      {/* INDIKATOR SCROLL */}

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">

        <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1 backdrop-blur-xs">

          <motion.div

            animate={{ y: [0, 8, 0] }}

            transition={{ duration: 1.5, repeat: Infinity }}

            className="w-1 h-1.5 rounded-full bg-steel-400"

          />

        </div>

      </div>

    </section>

  );

} 

