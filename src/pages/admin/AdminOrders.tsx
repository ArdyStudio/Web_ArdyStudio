import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Download, Eye } from 'lucide-react';
import {
  supabase,
  ORDER_STATUSES,
  PACKAGE_LABELS,
  type Order,
  type OrderStatus,
} from '../../lib/supabaseClient';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';

const PACKAGE_PRICES: Record<string, number> = { mvp: 250, dynamic: 800, saas: 2500 };

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'created_at' | 'tanggal_deadline'>('created_at');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order(sortBy, { ascending: sortBy === 'tanggal_deadline' });
    if (!error && data) setOrders(data as Order[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, [sortBy]);

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        o.nama.toLowerCase().includes(search.toLowerCase()) ||
        o.email.toLowerCase().includes(search.toLowerCase()) ||
        o.no_telepon.includes(search);
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [orders, search, statusFilter]);

  const updateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingStatus(true);
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId);
    setUpdatingStatus(false);
    if (error) {
      toast.error('Gagal update status');
    } else {
      toast.success('Status diperbarui');
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    }
  };

  const exportCSV = () => {
    const headers = ['Nama', 'Perusahaan', 'Email', 'Telepon', 'Alamat', 'Paket', 'Tgl Pesan', 'Deadline', 'Status', 'Catatan'];
    const rows = filtered.map((o) => [
      o.nama,
      o.nama_perusahaan || '',
      o.email,
      o.no_telepon,
      o.alamat,
      PACKAGE_LABELS[o.paket_dipilih],
      o.tanggal_pesan,
      o.tanggal_deadline,
      o.status,
      o.catatan_tambahan || '',
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported');
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 glass rounded-lg animate-pulse" />
        <div className="h-96 glass rounded-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-portal-bright mb-1">Orders</h1>
          <p className="text-sm text-steel-300">Kelola semua pesanan masuk</p>
        </div>
        <button onClick={exportCSV} className="btn-ghost text-sm flex items-center gap-2 self-start">
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-400" />
          <input
            type="text"
            placeholder="Cari nama, email, telepon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-850/60 border border-steel-300/15 text-portal-bright placeholder-steel-400/50 focus:outline-none focus:ring-2 focus:ring-steel-400/30 focus:border-steel-300/40 transition-all text-sm"
          />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-400 pointer-events-none" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'all')}
            className="pl-10 pr-8 py-2.5 rounded-xl bg-navy-850/60 border border-steel-300/15 text-portal-bright focus:outline-none focus:ring-2 focus:ring-steel-400/30 text-sm appearance-none cursor-pointer"
          >
            <option value="all">All Status</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'created_at' | 'tanggal_deadline')}
          className="px-4 py-2.5 rounded-xl bg-navy-850/60 border border-steel-300/15 text-portal-bright focus:outline-none focus:ring-2 focus:ring-steel-400/30 text-sm cursor-pointer"
        >
          <option value="created_at">Sort: Newest</option>
          <option value="tanggal_deadline">Sort: Deadline</option>
        </select>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-steel-400 uppercase tracking-wider border-b border-steel-300/10 bg-navy-850/30">
                <th className="px-5 py-3 font-medium">Client</th>
                <th className="px-5 py-3 font-medium">Package</th>
                <th className="px-5 py-3 font-medium">Deadline</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o, idx) => {
                const statusInfo = ORDER_STATUSES.find((s) => s.value === o.status);
                return (
                  <motion.tr
                    key={o.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="border-b border-steel-300/5 last:border-0 hover:bg-steel-600/5 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <div className="font-medium text-portal-bright">{o.nama}</div>
                      <div className="text-xs text-steel-400">{o.email}</div>
                    </td>
                    <td className="px-5 py-3 text-steel-200">
                      {PACKAGE_LABELS[o.paket_dipilih]}
                      <div className="text-xs text-steel-400">
                        ${PACKAGE_PRICES[o.paket_dipilih].toLocaleString()}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-steel-300">
                      {new Date(o.tanggal_deadline).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium border ${statusInfo?.color}`}>
                        {statusInfo?.label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => setSelectedOrder(o)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-steel-200 hover:text-portal-bright hover:bg-steel-600/15 transition-colors"
                      >
                        <Eye size={14} />
                        Detail
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-steel-400">
                    Tidak ada pesanan ditemukan
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title="Order Detail"
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Nama', value: selectedOrder.nama },
                { label: 'Perusahaan', value: selectedOrder.nama_perusahaan || '-' },
                { label: 'Email', value: selectedOrder.email },
                { label: 'Telepon', value: selectedOrder.no_telepon },
                { label: 'Tanggal Pesan', value: new Date(selectedOrder.tanggal_pesan).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) },
                { label: 'Deadline', value: new Date(selectedOrder.tanggal_deadline).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) },
              ].map((f) => (
                <div key={f.label}>
                  <div className="text-xs text-steel-400 uppercase tracking-wider mb-1">{f.label}</div>
                  <div className="text-sm text-portal-bright font-medium">{f.value}</div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-xs text-steel-400 uppercase tracking-wider mb-1">Alamat</div>
              <div className="text-sm text-portal-bright">{selectedOrder.alamat}</div>
            </div>

            <div>
              <div className="text-xs text-steel-400 uppercase tracking-wider mb-1">Paket</div>
              <div className="text-sm text-portal-bright font-medium">
                {PACKAGE_LABELS[selectedOrder.paket_dipilih]} — ${PACKAGE_PRICES[selectedOrder.paket_dipilih].toLocaleString()}
              </div>
            </div>

            {selectedOrder.catatan_tambahan && (
              <div>
                <div className="text-xs text-steel-400 uppercase tracking-wider mb-1">Catatan</div>
                <div className="text-sm text-steel-200 p-3 rounded-xl bg-navy-850/40 border border-steel-300/10">
                  {selectedOrder.catatan_tambahan}
                </div>
              </div>
            )}

            {/* Status updater */}
            <div className="pt-4 border-t border-steel-300/10">
              <div className="text-xs text-steel-400 uppercase tracking-wider mb-2">Update Status</div>
              <div className="flex flex-wrap gap-2">
                {ORDER_STATUSES.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => updateStatus(selectedOrder.id, s.value)}
                    disabled={updatingStatus || selectedOrder.status === s.value}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all disabled:opacity-50 ${
                      selectedOrder.status === s.value
                        ? s.color + ' ring-1 ring-steel-300/30'
                        : 'border-steel-300/15 text-steel-300 hover:bg-steel-600/15'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
