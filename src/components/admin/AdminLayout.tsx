import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  LogOut,
  Rocket,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders', icon: Package },
  { to: '/admin/services', label: 'Services', icon: Rocket },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-navy-950 flex">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex w-64 flex-col glass-darker border-r border-steel-300/10 fixed inset-y-0 left-0 z-30">
        <div className="px-6 py-5 border-b border-steel-300/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-navy-400 to-steel-500 flex items-center justify-center">
              <Rocket size={18} className="text-portal-bright" />
            </div>
            <div>
              <span className="font-display font-bold text-base text-portal-bright">
                Ardy<span className="text-steel-300">Studio</span>
              </span>
              <div className="text-[10px] text-steel-400 uppercase tracking-widest">Admin CMS</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-navy-500/30 to-steel-600/20 text-portal-bright border border-steel-300/20'
                    : 'text-steel-300 hover:text-portal-bright hover:bg-steel-600/10'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 pb-6">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-300 hover:bg-red-950/30 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 glass-darker border-b border-steel-300/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-400 to-steel-500 flex items-center justify-center">
            <Rocket size={16} className="text-portal-bright" />
          </div>
          <span className="font-display font-bold text-sm text-portal-bright">ArdyStudio Admin</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="text-steel-200">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="lg:hidden fixed inset-y-0 left-0 w-64 glass-darker border-r border-steel-300/10 z-40 pt-16"
          >
            <nav className="px-3 py-4 space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-steel-600/20 text-portal-bright border border-steel-300/20'
                        : 'text-steel-300 hover:bg-steel-600/10'
                    }`
                  }
                >
                  <item.icon size={18} />
                  {item.label}
                </NavLink>
              ))}
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-300 hover:bg-red-950/30 transition-colors"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
