import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Save, X, GripVertical } from 'lucide-react';
import { supabase, type Service, type PackageSlug } from '../../lib/supabaseClient';
import Modal from '../../components/ui/Modal';
import { FormField, TextAreaField, SelectField } from '../../components/ui/FormField';
import toast from 'react-hot-toast';

type ServiceFormData = {
  nama_paket: string;
  slug: PackageSlug;
  harga: number;
  deskripsi: string;
  fitur: string;
  badge: string;
  urutan_tampil: number;
};

const emptyForm: ServiceFormData = {
  nama_paket: '',
  slug: 'mvp',
  harga: 0,
  deskripsi: '',
  fitur: '',
  badge: '',
  urutan_tampil: 1,
};

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceFormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchServices = async () => {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('urutan_tampil', { ascending: true });
    if (!error && data) setServices(data as Service[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreate = () => {
    setForm(emptyForm);
    setEditingId(null);
    setModalOpen(true);
  };

  const openEdit = (s: Service) => {
    setForm({
      nama_paket: s.nama_paket,
      slug: s.slug,
      harga: s.harga,
      deskripsi: s.deskripsi,
      fitur: Array.isArray(s.fitur) ? s.fitur.join('\n') : '',
      badge: s.badge || '',
      urutan_tampil: s.urutan_tampil,
    });
    setEditingId(s.id);
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    const fiturArray = form.fitur.split('\n').map((f) => f.trim()).filter(Boolean);
    const payload = {
      nama_paket: form.nama_paket,
      slug: form.slug,
      harga: Number(form.harga),
      deskripsi: form.deskripsi,
      fitur: fiturArray,
      badge: form.badge || null,
      urutan_tampil: Number(form.urutan_tampil),
    };

    let success = false;
    if (editingId) {
      const { error } = await supabase.from('services').update(payload).eq('id', editingId);
      if (error) toast.error('Gagal update paket');
      else { toast.success('Paket diperbarui'); success = true; }
    } else {
      const { error } = await supabase.from('services').insert(payload);
      if (error) toast.error('Gagal tambah paket');
      else { toast.success('Paket ditambahkan'); success = true; }
    }

    setSaving(false);
    if (success) {
      setModalOpen(false);
      fetchServices();
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const { error } = await supabase.from('services').delete().eq('id', deleteId);
    if (error) {
      toast.error('Gagal hapus paket');
    } else {
      toast.success('Paket dihapus');
      fetchServices();
    }
    setDeleteId(null);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 glass rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-64 glass rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-portal-bright mb-1">Services</h1>
          <p className="text-sm text-steel-300">Kelola paket layanan — CRUD penuh</p>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm flex items-center gap-2 self-start">
          <Plus size={16} />
          Tambah Paket
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {services.map((s, idx) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="glass rounded-2xl p-5 hover:shadow-glass-hover transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <GripVertical size={14} className="text-steel-400/50" />
                <span className="text-xs text-steel-400">#{s.urutan_tampil}</span>
              </div>
              {s.badge && (
                <span className="badge text-[10px]">{s.badge}</span>
              )}
            </div>

            <h3 className="font-display font-bold text-lg text-portal-bright mb-1">{s.nama_paket}</h3>
            <div className="font-display font-extrabold text-2xl text-gradient-bright mb-2">
              ${s.harga.toLocaleString()}
            </div>
            <p className="text-sm text-steel-300 mb-3 line-clamp-2">{s.deskripsi}</p>

            <ul className="space-y-1 mb-4">
              {s.fitur.slice(0, 3).map((f, i) => (
                <li key={i} className="text-xs text-steel-200 flex items-start gap-1.5">
                  <span className="text-portal-mid mt-0.5">•</span>
                  {f}
                </li>
              ))}
              {s.fitur.length > 3 && (
                <li className="text-xs text-steel-400 pl-3">+{s.fitur.length - 3} lainnya</li>
              )}
            </ul>

            <div className="flex gap-2 pt-3 border-t border-steel-300/10">
              <button
                onClick={() => openEdit(s)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-steel-200 hover:bg-steel-600/15 hover:text-portal-bright transition-colors"
              >
                <Edit2 size={14} />
                Edit
              </button>
              <button
                onClick={() => setDeleteId(s.id)}
                className="flex items-center justify-center px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-red-950/30 transition-colors"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Paket' : 'Tambah Paket'}
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              label="Nama Paket"
              required
              value={form.nama_paket}
              onChange={(e) => setForm({ ...form, nama_paket: e.target.value })}
              placeholder="MVP Landing Page"
            />
            <SelectField
              label="Slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value as PackageSlug })}
            >
              <option value="mvp">mvp</option>
              <option value="dynamic">dynamic</option>
              <option value="saas">saas</option>
            </SelectField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FormField
              label="Harga ($)"
              required
              type="number"
              value={form.harga}
              onChange={(e) => setForm({ ...form, harga: Number(e.target.value) })}
              placeholder="250"
            />
            <FormField
              label="Badge"
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
              placeholder="Best Value"
            />
            <FormField
              label="Urutan"
              type="number"
              value={form.urutan_tampil}
              onChange={(e) => setForm({ ...form, urutan_tampil: Number(e.target.value) })}
            />
          </div>

          <TextAreaField
            label="Deskripsi"
            required
            value={form.deskripsi}
            onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
            placeholder="Deskripsi paket..."
            rows={2}
          />

          <TextAreaField
            label="Fitur (satu per baris)"
            required
            value={form.fitur}
            onChange={(e) => setForm({ ...form, fitur: e.target.value })}
            placeholder={'Desain custom responsive\nContact form terintegrasi\nSEO dasar'}
            rows={5}
          />

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary flex-1 disabled:opacity-60"
            >
              <span className="flex items-center justify-center gap-2">
                <Save size={16} />
                {saving ? 'Menyimpan...' : 'Simpan'}
              </span>
            </button>
            <button onClick={() => setModalOpen(false)} className="btn-ghost flex items-center gap-2">
              <X size={16} />
              Batal
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Hapus Paket?"
        size="sm"
      >
        <p className="text-sm text-steel-200 mb-5">
          Tindakan ini tidak dapat dibatalkan. Paket akan dihapus permanen
          dari database.
        </p>
        <div className="flex gap-3">
          <button onClick={handleDelete} className="btn-primary flex-1 !bg-red-900/50 !border-red-500/30 hover:!bg-red-800/50">
            Ya, Hapus
          </button>
          <button onClick={() => setDeleteId(null)} className="btn-ghost">
            Batal
          </button>
        </div>
      </Modal>
    </div>
  );
}
