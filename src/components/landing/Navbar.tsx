import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOrderClick: () => void;
}

const navLinks = [
  { label: 'About Us', href: '#about-us' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none flex justify-center">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`pointer-events-auto w-full max-w-6xl transition-all duration-500 border flex flex-col justify-center ${
          scrolled 
            ? 'bg-slate-950/40 backdrop-blur-xl border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.4)] rounded-full py-2.5 px-6' 
            : 'bg-transparent backdrop-blur-none border-transparent py-4 px-8'
        }`}
      >
        <div className="flex items-center justify-between w-full">
          
          {/* LOGO AREA */}
          <a href="#hero" className="flex items-center gap-0 group">
            <div className="relative flex items-center justify-center">
              <img 
                src="/logo-ardystudio.png" 
                alt="ArdyStudio Logo" 
                className="h-10 w-auto object-contain scale-105 origin-right transition-transform duration-300 group-hover:scale-110 select-none filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]" 
              />
            </div>
            <span className="font-sans font-bold text-lg text-portal-bright tracking-tight transition-colors group-hover:text-white -ml-1.5 select-none">
              Ardy<span className="text-steel-300 font-normal">Studio</span>
            </span>
          </a>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 text-xs font-medium text-steel-200 hover:text-portal-bright transition-colors rounded-full hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#/admin/login"
              className="text-xs font-medium text-steel-400 hover:text-portal-bright transition-colors"
            >
              Admin
            </a>
            <button 
              onClick={onOrderClick} 
              className={`text-xs font-semibold shadow-glow-sm hover:shadow-glow-md transition-all duration-300 bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 ${
                scrolled ? 'px-4 py-2 rounded-full' : 'px-5 py-2.5 rounded-xl'
              }`}
            >
              Order Now
            </button>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="md:hidden p-2 text-steel-200 hover:text-portal-bright transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* MOBILE DRAWER */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden mt-3 pt-3 border-t border-white/5"
            >
              <div className="space-y-1 pb-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-2 text-sm font-medium text-steel-200 hover:text-portal-bright hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="h-px bg-white/5 my-2" />
                <button 
                  onClick={onOrderClick} 
                  className={`text-xs font-semibold transition-all duration-300 bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 ${
                  scrolled ? 'px-4 py-2 rounded-full' : 'px-5 py-2.5 rounded-xl'
                }`}
                >
                Order Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}