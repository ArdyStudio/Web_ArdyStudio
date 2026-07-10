import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  Package,
  Clock,
  CheckCircle2,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { supabase, ORDER_STATUSES, PACKAGE_LABELS, type Order, type OrderStatus } from '../../lib/supabaseClient';

const STATUS_COLORS: Record<OrderStatus, string> = {
  new: '#7096b5',
  confirmed: '#3b82f6',
  in_progress: '#f59e0b',
  delivered: '#14b8a6',
  completed: '#10b981',
};

const PACKAGE_PRICES: Record<string, number> = {
  mvp: 250,
  dynamic: 800,
  saas: 2500,
};

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) setOrders(data as Order[]);
        setLoading(false);
      });
  }, []);

  const stats = useMemo(() => {
    const total = orders.length;
    const byStatus: Record<string, number> = {};
    ORDER_STATUSES.forEach((s) => (byStatus[s.value] = 0));
    orders.forEach((o) => (byStatus[o.status] = (byStatus[o.status] || 0) + 1));

    const revenue = orders
      .filter((o) => o.status === 'completed' || o.status === 'delivered')
      .reduce((sum, o) => sum + (PACKAGE_PRICES[o.paket_dipilih] || 0), 0);

    const potentialRevenue = orders
      .filter((o) => o.status !== 'completed')
      .reduce((sum, o) => sum + (PACKAGE_PRICES[o.paket_dipilih] || 0), 0);

    const byPackage: Record<string, number> = { mvp: 0, dynamic: 0, saas: 0 };
    orders.forEach((o) => (byPackage[o.paket_dipilih] = (byPackage[o.paket_dipilih] || 0) + 1));

    return { total, byStatus, revenue, potentialRevenue, byPackage };
  }, [orders]);

  const statusData = ORDER_STATUSES.map((s) => ({
    name: s.label,
    value: stats.byStatus[s.value] || 0,
    color: STATUS_COLORS[s.value],
  }));

  const packageData = Object.entries(stats.byPackage).map(([key, value]) => ({
    name: PACKAGE_LABELS[key as keyof typeof PACKAGE_LABELS]?.split(' ')[0] || key,
    orders: value,
  }));

  const cards = [
    {
      label: 'Total Orders',
      value: stats.total,
      icon: Package,
      trend: '+12%',
      trendUp: true,
      color: 'from-navy-400 to-steel-500',
    },
    {
      label: 'Revenue (Confirmed)',
      value: `$${stats.revenue.toLocaleString()}`,
      icon: DollarSign,
      trend: '+8%',
      trendUp: true,
      color: 'from-emerald-600/40 to-teal-700/30',
    },
    {
      label: 'Potential Revenue',
      value: `$${stats.potentialRevenue.toLocaleString()}`,
      icon: TrendingUp,
      trend: 'Pipeline',
      trendUp: true,
      color: 'from-amber-600/30 to-orange-700/20',
    },
    {
      label: 'Completed',
      value: stats.byStatus.completed || 0,
      icon: CheckCircle2,
      trend: stats.total > 0 ? `${Math.round(((stats.byStatus.completed || 0) / stats.total) * 100)}%` : '0%',
      trendUp: true,
      color: 'from-teal-600/30 to-cyan-700/20',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 glass rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 glass rounded-2xl animate-pulse" />
          ))}
        </div>
        <div className="h-96 glass rounded-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl text-portal-bright mb-1">Dashboard</h1>
        <p className="text-sm text-steel-300">Ringkasan pesanan dan performa bisnis</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="glass rounded-2xl p-5 hover:shadow-glass-hover transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center shadow-glow-sm`}>
                <card.icon size={18} className="text-portal-glow" />
              </div>
              <span className={`flex items-center gap-0.5 text-xs font-medium ${card.trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
                {card.trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {card.trend}
              </span>
            </div>
            <div className="font-display font-extrabold text-2xl text-portal-bright mb-0.5">
              {card.value}
            </div>
            <div className="text-xs text-steel-400">{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar chart — orders by package */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass rounded-2xl p-6"
        >
          <h3 className="font-display font-semibold text-base text-portal-bright mb-1">
            Orders by Package
          </h3>
          <p className="text-xs text-steel-400 mb-5">Distribusi pesanan per paket layanan</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={packageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(168,196,216,0.08)" />
              <XAxis dataKey="name" stroke="#8aacc8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#8aacc8" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(10,18,32,0.95)',
                  border: '1px solid rgba(168,196,216,0.15)',
                  borderRadius: '12px',
                  color: '#e8f2f8',
                }}
                cursor={{ fill: 'rgba(112,150,181,0.08)' }}
              />
              <Bar dataKey="orders" fill="#5c7fa0" radius={[6, 6, 0, 0]} maxBarSize={60} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie chart — orders by status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="font-display font-semibold text-base text-portal-bright mb-1">
            Status Distribution
          </h3>
          <p className="text-xs text-steel-400 mb-5">Status pesanan saat ini</p>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="rgba(10,18,32,0.5)" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'rgba(10,18,32,0.95)',
                  border: '1px solid rgba(168,196,216,0.15)',
                  borderRadius: '12px',
                  color: '#e8f2f8',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {statusData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-steel-300">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-medium text-portal-bright">{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent orders table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-base text-portal-bright">Recent Orders</h3>
          <Clock size={16} className="text-steel-400" />
        </div>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-steel-400 uppercase tracking-wider border-b border-steel-300/10">
                <th className="pb-3 pr-4 font-medium">Client</th>
                <th className="pb-3 pr-4 font-medium">Package</th>
                <th className="pb-3 pr-4 font-medium">Deadline</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((o) => {
                const statusInfo = ORDER_STATUSES.find((s) => s.value === o.status);
                return (
                  <tr key={o.id} className="border-b border-steel-300/5 last:border-0">
                    <td className="py-3 pr-4">
                      <div className="font-medium text-portal-bright">{o.nama}</div>
                      <div className="text-xs text-steel-400">{o.email}</div>
                    </td>
                    <td className="py-3 pr-4 text-steel-200">
                      {PACKAGE_LABELS[o.paket_dipilih]}
                    </td>
                    <td className="py-3 pr-4 text-steel-300">
                      {new Date(o.tanggal_deadline).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${statusInfo?.color}`}>
                        {statusInfo?.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-steel-400">
                    Belum ada pesanan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
