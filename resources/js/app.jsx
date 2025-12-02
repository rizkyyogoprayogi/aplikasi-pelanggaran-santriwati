import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './bootstrap';
import '../css/app.css';

const axios = window.axios;

// Modal component
function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold transition"
          >
            ×
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// Modal form untuk tambah santriwati
function TambahSantriwatiModal({ isOpen, onClose, onSuccess, showToast }) {
  const [form, setForm] = useState({ nama: '', nomorinduk: '', kelas: '', orangtua: '' });

  const resetForm = () => {
    setForm({ nama: '', nomorinduk: '', kelas: '', orangtua: '' });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('/api/siswa', form)
      .then(() => {
        showToast('Data berhasil ditambahkan.', 'success');
        resetForm();
        onSuccess();
        onClose();
      })
      .catch(err => {
        console.error('Create gagal', err);
        if (err?.response && err.response.status === 422) {
          const errors = err.response.data?.errors || {};
          if (errors.nomorinduk) {
            return showToast('Nomor Induk Sudah Digunakan', 'error');
          }
          return showToast(err.response.data?.message || 'Validasi gagal. Cek input.', 'error');
        }
        showToast('Gagal menambah data. Cek konsol.', 'error');
      });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="➕ Tambah Data Santriwati">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nama" className="block text-sm font-semibold text-gray-700 mb-2">
            Nama *
          </label>
          <input
            id="nama"
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama santriwati"
            required
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="nomorinduk" className="block text-sm font-semibold text-gray-700 mb-2">
            Nomor Induk *
          </label>
          <input
            id="nomorinduk"
            type="text"
            name="nomorinduk"
            value={form.nomorinduk}
            onChange={handleChange}
            placeholder="Masukkan nomor induk"
            required
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="kelas" className="block text-sm font-semibold text-gray-700 mb-2">
            Kelas *
          </label>
          <input
            id="kelas"
            type="text"
            name="kelas"
            value={form.kelas}
            onChange={handleChange}
            placeholder="Masukkan kelas (mis: 10A)"
            required
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="orangtua" className="block text-sm font-semibold text-gray-700 mb-2">
            Orang Tua
          </label>
          <input
            id="orangtua"
            type="text"
            name="orangtua"
            value={form.orangtua}
            onChange={handleChange}
            placeholder="Nama orang tua (opsional)"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          />
        </div>
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition shadow-md"
          >
            ✓ Tambah
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition shadow-md"
          >
            ✕ Batal
          </button>
        </div>
      </form>
    </Modal>
  );
}

// Modal form untuk tambah pelanggaran
function TambahPelanggaranModal({ isOpen, onClose, siswaList = [], showToast }) {
  const [form, setForm] = useState({ siswaId: '', jenisPelanggaran: '', tanggal: '', keterangan: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: implement pelanggaran API call
    showToast('Fitur pelanggaran sedang dikembangkan.', 'info');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="➕ Tambah Pelanggaran">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="siswaId" className="block text-sm font-semibold text-gray-700 mb-2">
            Pilih Santriwati *
          </label>
          <select
            id="siswaId"
            name="siswaId"
            value={form.siswaId}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          >
            <option value="">-- Pilih Santriwati --</option>
          </select>
        </div>
        <div>
          <label htmlFor="jenisPelanggaran" className="block text-sm font-semibold text-gray-700 mb-2">
            Jenis Pelanggaran *
          </label>
          <input
            id="jenisPelanggaran"
            type="text"
            name="jenisPelanggaran"
            value={form.jenisPelanggaran}
            onChange={handleChange}
            placeholder="Masukkan jenis pelanggaran"
            required
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="tanggal" className="block text-sm font-semibold text-gray-700 mb-2">
            Tanggal Pelanggaran *
          </label>
          <input
            id="tanggal"
            type="date"
            name="tanggal"
            value={form.tanggal}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="keterangan" className="block text-sm font-semibold text-gray-700 mb-2">
            Keterangan
          </label>
          <textarea
            id="keterangan"
            name="keterangan"
            value={form.keterangan}
            onChange={handleChange}
            placeholder="Masukkan keterangan (opsional)"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition"
            rows="3"
          />
        </div>
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition shadow-md"
          >
            ✓ Tambah
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 rounded-lg transition shadow-md"
          >
            ✕ Batal
          </button>
        </div>
      </form>
    </Modal>
  );
}

// StudentProfile component
function StudentProfile({ siswaId, onBack, showToast }) {
  const [siswa, setSiswa] = useState(null);
  const [pelanggarans, setPelanggarans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, [siswaId]);

  const loadProfileData = () => {
    setLoading(true);
    if (axios) {
      Promise.all([
        axios.get(`/api/siswa/${siswaId}`),
        axios.get(`/api/siswa/${siswaId}/pelanggarans`)
      ])
        .then(([siswaRes, pelanggaranRes]) => {
          setSiswa(siswaRes.data);
          setPelanggarans(Array.isArray(pelanggaranRes.data) ? pelanggaranRes.data : []);
        })
        .catch(err => {
          console.error('Load profile error:', err);
          showToast('Gagal memuat profil. Cek konsol.', 'error');
        })
        .finally(() => setLoading(false));
    }
  };

  const handleDeletePelanggaran = (id) => {
    if (!confirm('Yakin ingin menghapus pelanggaran ini?')) return;
    axios.delete(`/api/pelanggaran/${id}`)
      .then(() => {
        loadProfileData();
        showToast('Pelanggaran berhasil dihapus.', 'success');
      })
      .catch(err => {
        console.error('Delete error:', err);
        showToast('Gagal menghapus pelanggaran.', 'error');
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">⏳ Memuat profil...</p>
        </div>
      </div>
    );
  }

  if (!siswa) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Data siswa tidak ditemukan</p>
          <button
            onClick={onBack}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition"
          >
            ← Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <button
          onClick={onBack}
          className="mb-6 bg-gray-600 hover:bg-gray-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          ← Kembali
        </button>

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-l-4 border-blue-500">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">📋 Profil Santriwati</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm font-semibold text-gray-600">Nama</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{siswa.nama}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm font-semibold text-gray-600">Nomor Induk</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{siswa.nomorinduk}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm font-semibold text-gray-600">Kelas</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{siswa.kelas}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm font-semibold text-gray-600">Orang Tua</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{siswa.orangtua || '-'}</p>
            </div>
          </div>
        </div>

        {/* Violations List */}
        <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-red-500">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">⚠️ Daftar Pelanggaran ({pelanggarans.length})</h2>
          
          {pelanggarans.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-lg">📭 Belum ada pelanggaran tercatat</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pelanggarans.map(p => (
                <div
                  key={p.id}
                  className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500 flex justify-between items-start"
                >
                  <div className="flex-1">
                    <p className="text-lg font-semibold text-gray-900">{p.jenis_pelanggaran}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      📅 {new Date(p.tanggal).toLocaleDateString('id-ID')}
                    </p>
                    {p.keterangan && (
                      <p className="text-sm text-gray-700 mt-2">📝 {p.keterangan}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDeletePelanggaran(p.id)}
                    className="ml-4 bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-2 rounded-lg text-sm transition"
                  >
                    🗑️ Hapus
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedSiswaId, setSelectedSiswaId] = useState(null);

  // Toast notifications
  const [toasts, setToasts] = useState([]);
  const showToast = (message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    const t = { id, message, type };
    setToasts(prev => [t, ...prev]);
    setTimeout(() => {
      setToasts(prev => prev.filter(x => x.id !== id));
    }, duration);
  };

  if (currentPage === 'profile') {
    return (
      <>
        <StudentProfile
          siswaId={selectedSiswaId}
          onBack={() => setCurrentPage('dashboard')}
          showToast={showToast}
        />
        {/* Toast container */}
        <div className="fixed top-4 right-4 z-50 flex flex-col items-end space-y-2">
          {toasts.map(t => (
            <div
              key={t.id}
              className={
                `max-w-sm w-full px-4 py-2 rounded shadow-lg text-sm transition-opacity duration-200 ` +
                (t.type === 'error'
                  ? 'bg-red-500 text-white'
                  : t.type === 'success'
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-900 text-white')
              }
            >
              {t.message}
            </div>
          ))}
        </div>
      </>
    );
  }

  return <Dashboard onViewProfile={(id) => { setSelectedSiswaId(id); setCurrentPage('profile'); }} showToast={showToast} toasts={toasts} />;
}

function Dashboard({ onViewProfile, showToast, toasts }) {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [modalSantriwatiOpen, setModalSantriwatiOpen] = useState(false);
  const [modalPelanggaranOpen, setModalPelanggaranOpen] = useState(false);

  const resetForm = () => {
    setEditingId(null);
  };

  const loadSiswa = () => {
    setLoading(true);
    if (axios) {
      axios
        .get('/api/siswa')
        .then(res => {
          const data = res.data;
          const list = Array.isArray(data) ? data : (data?.data || []);
          setSiswa(list);
        })
        .catch(err => console.error('Gagal memuat data:', err))
        .finally(() => setLoading(false));
    } else {
      fetch('/api/siswa')
        .then(res => res.json())
        .then(data => {
          const list = Array.isArray(data) ? data : (data?.data || []);
          setSiswa(list);
        })
        .catch(err => console.error('Gagal memuat data:', err))
        .finally(() => setLoading(false));
    }
  };

  useEffect(() => {
    loadSiswa();
  }, []);

  const handleEdit = (item) => {
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;
    axios.delete(`/api/siswa/${id}`)
      .then(() => {
        loadSiswa();
        showToast('Siswa berhasil dihapus.', 'success');
      })
      .catch(err => {
        console.error('Hapus gagal', err);
        showToast('Gagal menghapus data. Cek konsol.', 'error');
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">📋 Dashboard Pelanggaran Santriwati</h1>
        <p className="text-gray-600">Kelola data santriwati dengan mudah</p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div
          onClick={() => setModalSantriwatiOpen(true)}
          className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-blue-500 cursor-pointer hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="flex items-center gap-4">
            <div className="text-5xl">➕</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Tambah Santriwati</h2>
              <p className="text-gray-600 mt-1">Catat data santriwati baru</p>
            </div>
          </div>
        </div>

        <div
          onClick={() => setModalPelanggaranOpen(true)}
          className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-red-500 cursor-pointer hover:shadow-xl hover:scale-105 transition transform"
        >
          <div className="flex items-center gap-4">
            <div className="text-5xl">⚠️</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Tambah Pelanggaran</h2>
              <p className="text-gray-600 mt-1">Catat pelanggaran santriwati</p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Santriwati */}
      <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-500">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">📊 Daftar Santriwati</h2>
        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">⏳ Memuat data...</p>
          </div>
        ) : siswa.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">📭 Tidak ada data santriwati</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                  <th className="px-4 py-3 text-left font-semibold">ID</th>
                  <th className="px-4 py-3 text-left font-semibold">Nama</th>
                  <th className="px-4 py-3 text-left font-semibold">Nomor Induk</th>
                  <th className="px-4 py-3 text-left font-semibold">Kelas</th>
                  <th className="px-4 py-3 text-left font-semibold">Orang Tua</th>
                  <th className="px-4 py-3 text-center font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {siswa.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`border-b transition hover:bg-gray-50 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="px-4 py-3 text-gray-700 font-medium">#{item.id}</td>
                    <td className="px-4 py-3 text-gray-800 font-semibold">{item.nama}</td>
                    <td className="px-4 py-3 text-gray-700">{item.nomorinduk}</td>
                    <td className="px-4 py-3 text-gray-700">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {item.kelas}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{item.orangtua || '-'}</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                        <button
                          onClick={() => onViewProfile(item.id)}
                          className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-semibold px-3 py-1 rounded-lg text-sm transition shadow-md"
                        >
                          👁️ Profil
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white font-semibold px-3 py-1 rounded-lg text-sm transition shadow-md"
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      <TambahSantriwatiModal
        isOpen={modalSantriwatiOpen}
        onClose={() => setModalSantriwatiOpen(false)}
        onSuccess={loadSiswa}
        showToast={showToast}
      />
      <TambahPelanggaranModal
        isOpen={modalPelanggaranOpen}
        onClose={() => setModalPelanggaranOpen(false)}
        siswaList={siswa}
        showToast={showToast}
      />

      {/* Toast container */}
      <div className="fixed top-4 right-4 z-50 flex flex-col items-end space-y-2">
        {toasts.map(t => (
          <div
            key={t.id}
            className={
              `max-w-sm w-full px-4 py-2 rounded shadow-lg text-sm transition-opacity duration-200 ` +
              (t.type === 'error'
                ? 'bg-red-500 text-white'
                : t.type === 'success'
                ? 'bg-green-500 text-white'
                : 'bg-gray-900 text-white')
            }
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);
