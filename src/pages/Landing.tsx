import { useState, useCallback } from 'react';
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import AboutUs from '../components/landing/AboutUs';
import WhyUs from '../components/landing/WhyUs';
import ServicesBento from '../components/landing/ServicesBento';
import Process from '../components/landing/Process';
import OrderForm from '../components/landing/OrderForm';
import Footer from '../components/landing/Footer';
import type { PackageSlug } from '../lib/supabaseClient';

// Mengimpor style fallback moon-walk agar aktif di halaman ini
import '../styles/moon-walk-fallback.css';

export default function Landing() {
  const [selectedPackage, setSelectedPackage] = useState<PackageSlug | null>(null);

  const handleSelectPackage = useCallback((slug: PackageSlug) => {
    setSelectedPackage(slug);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleOrderClick = useCallback(() => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handlePackageConsumed = useCallback(() => {
    setSelectedPackage(null);
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent overflow-x-hidden">
      
      {/* 1. BACKGROUND VIDEO & FALLBACK GRID */}
      <div className="fixed inset-0 w-full h-full z-0 moon-walk-fallback pointer-events-none">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="auto"
          className="w-full h-full object-cover opacity-70"
        >
          <source src="/moon-walk.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 2. KONTEN UTAMA APLIKASI */}
      <div className="relative z-10 bg-transparent">
        <Navbar onOrderClick={handleOrderClick} />
        
        {/* Section Utama */}
        <Hero onOrderClick={handleOrderClick} />
        
        {/* Urutan Baru: About Us -> Why Us -> Services -> Process */}
        <AboutUs />
        <WhyUs />
        <ServicesBento onSelectPackage={handleSelectPackage} />
        <Process />
        
        {/* Form & Footer */}
        <OrderForm
          initialPackage={selectedPackage}
          onPackageConsumed={handlePackageConsumed}
        />
        <Footer />
      </div>
    </div>
  );
}