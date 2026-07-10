import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Mail, Lock, Loader2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      toast.error(error);
    } else {
      toast.success('Login berhasil!');
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-navy-600/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-steel-600/15 blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="glass-darker rounded-2xl p-8 shadow-glass-hover">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-navy-400 to-steel-500 flex items-center justify-center shadow-glow-sm">
              <Rocket size={26} className="text-portal-bright" />
            </div>
            <h1 className="font-display font-bold text-2xl text-portal-bright mb-1">
              ArdyStudio Admin
            </h1>
            <p className="text-sm text-steel-300">Sign in to manage your CMS</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-steel-200">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@ardystudio.dev"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-850/60 border border-steel-300/15 text-portal-bright placeholder-steel-400/50 focus:outline-none focus:ring-2 focus:ring-steel-400/30 focus:border-steel-300/40 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-steel-200">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-850/60 border border-steel-300/15 text-portal-bright placeholder-steel-400/50 focus:outline-none focus:ring-2 focus:ring-steel-400/30 focus:border-steel-300/40 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-base disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={18} className="animate-spin" />
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-steel-300/10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-steel-300 hover:text-portal-bright transition-colors"
            >
              <ArrowLeft size={14} />
              Back to Landing Page
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
