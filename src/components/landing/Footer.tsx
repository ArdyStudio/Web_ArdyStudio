import { Rocket, Mail, Phone, MapPin, Github, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-steel-300/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-navy-400 to-steel-500 flex items-center justify-center">
                <Rocket size={18} className="text-portal-bright" />
              </div>
              <span className="font-display font-bold text-lg text-portal-bright">
                Ardy<span className="text-steel-300">Studio</span>
              </span>
            </div>
            <p className="text-sm text-steel-300 max-w-sm leading-relaxed">
              Jasa pembuatan website profesional. Dari landing page hingga
              produk SaaS siap diluncurkan — dengan desain premium dan
              teknologi modern.
            </p>
            <div className="flex gap-3 mt-5">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg glass-lighter flex items-center justify-center text-steel-300 hover:text-portal-bright hover:shadow-glow-sm transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-portal-bright mb-4 text-sm">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Why Us', href: '#why-us' },
                { label: 'Process', href: '#process' },
                { label: 'Pricing', href: '#pricing' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-steel-300 hover:text-portal-bright transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-portal-bright mb-4 text-sm">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-steel-300">
                <Mail size={14} className="text-steel-400" />
                hello@ardystudio.dev
              </li>
              <li className="flex items-center gap-2 text-steel-300">
                <Phone size={14} className="text-steel-400" />
                +62 812 3456 7890
              </li>
              <li className="flex items-center gap-2 text-steel-300">
                <MapPin size={14} className="text-steel-400" />
                Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-steel-300/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-steel-400">
            © 2026 ArdyStudio. All rights reserved.
          </p>
          <p className="text-xs text-steel-400">
            Built with React, Tailwind & Supabase
          </p>
        </div>
      </div>
    </footer>
  );
}
