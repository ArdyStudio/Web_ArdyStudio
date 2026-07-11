import { Mail, Phone, MapPin, Github, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy-950/30 backdrop-blur-xl py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Kolom 1: Branding */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden p-0.5 shadow-xl">
                <img 
                  src="/logo-ardystudio.png" 
                  alt="ArdyStudio Logo" 
                  className="w-full h-full object-contain scale-110" 
                />
              </div>
              <span className="font-display font-bold text-2xl text-white tracking-tight">ArdyStudio</span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-[280px]">
              Professional web development services. From high-converting landing pages to scalable SaaS products.
            </p>
            
            <div className="flex gap-3 pt-1">
              <a href="https://github.com/ArdyStudio" className="text-slate-500 hover:text-white transition-colors"><Github size={18} /></a>
              <a href="https://www.linkedin.com/in/ardy-andhika-haydar-4370a02b7/" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="https://instagram.com/ardy__10" className="text-slate-500 hover:text-white transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Kolom 2: Navigation - Teks lebih kontras (slate-200) */}
          <div className="md:justify-self-center">
            <h4 className="font-bold text-white mb-3 text-[10px] uppercase tracking-[0.2em] opacity-80">Navigation</h4>
            <ul className="space-y-2 text-xs">
              {['Services', 'Why Us', 'Process', 'Pricing'].map((label) => (
                <li key={label}>
                  <a 
                    href={`#${label.toLowerCase().replace(' ', '-')}`} 
                    className="text-slate-200 hover:text-white transition-colors font-medium"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Contact - Teks lebih kontras (slate-200) */}
          <div className="md:justify-self-end">
            <h4 className="font-bold text-white mb-3 text-[10px] uppercase tracking-[0.2em] opacity-80">Contact</h4>
            <ul className="space-y-2 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-portal-mid" />
                <span>ardyhaydar.work@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={13} className="text-portal-mid" />
                <span>+62 858-8095-7196</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={13} className="text-portal-mid" />
                <span>Tangerang, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-4 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-2 text-[10px] text-slate-600 uppercase tracking-wider">
          <p>© 2026 ArdyStudio. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span>Built By ArdyStudio.co</span>
          </div>
        </div>
      </div>
    </footer>
  );
}