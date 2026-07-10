import { useState, useCallback } from 'react';
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import ServicesBento from '../components/landing/ServicesBento';
import WhyUs from '../components/landing/WhyUs';
import Process from '../components/landing/Process';
import PricingSection from '../components/landing/PricingSection';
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
      {/* Kelas 'moon-walk-fallback' dipasang di sini sebagai base layer */}
      <div className="fixed inset-0 w-full h-full z-0 moon-walk-fallback pointer-events-none">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="auto"
          className="w-full h-full object-cover opacity-70"
          /* Anda bisa ubah opacity-70 ke 80 atau 90 jika ingin videonya lebih terang */
        >
          <source src="/moon-walk.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 2. KONTEN UTAMA APLIKASI (Berada di atas video karena z-10) */}
      <div className="relative z-10 bg-transparent">
        <Navbar onOrderClick={handleOrderClick} />
        <Hero onOrderClick={handleOrderClick} />
        <ServicesBento onSelectPackage={handleSelectPackage} />
        <WhyUs />
        <Process />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <OrderForm
          initialPackage={selectedPackage}
          onPackageConsumed={handlePackageConsumed}
        />
        <Footer />
      </div>
    </div>
  );
}