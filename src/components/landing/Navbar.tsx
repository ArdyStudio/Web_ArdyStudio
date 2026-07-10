import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket } from 'lucide-react';

interface NavbarProps {
  onOrderClick: () => void;
}

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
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
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'glass-darker shadow-glass py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-navy-400 to-steel-500 flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-md transition-all">
            <Rocket size={18} className="text-portal-bright" />
          </div>
          <span className="font-display font-bold text-lg text-portal-bright tracking-tight">
            Ardy<span className="text-steel-300">Studio</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-steel-200 hover:text-portal-bright transition-colors rounded-lg hover:bg-steel-600/10"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#/admin/login"
            className="text-sm font-medium text-steel-300 hover:text-portal-bright transition-colors"
          >
            Admin
          </a>
          <button onClick={onOrderClick} className="btn-primary">
            Pesan Sekarang
          </button>
        </div>

        <button
          className="md:hidden p-2 text-steel-200 hover:text-portal-bright"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden glass-darker border-t border-steel-300/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium text-steel-200 hover:text-portal-bright hover:bg-steel-600/10 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#/admin/login"
                className="block px-4 py-2.5 text-sm font-medium text-steel-300 hover:text-portal-bright hover:bg-steel-600/10 rounded-lg transition-colors"
              >
                Admin Login
              </a>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOrderClick();
                }}
                className="btn-primary w-full mt-2"
              >
                Pesan Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
