import React, { useState, useEffect } from 'react';
import { Plus, Search, Clock, AlertTriangle, BookCheck, BookOpen, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import PeminjamanModal from '../components/PeminjamanModal';
import PeminjamanDetailModal from '../components/PeminjamanDetailModal';
import { getAllPeminjaman, addPeminjaman } from '../lib/peminjamanService';

const Peminjaman = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDetailOpen, setIsDetailOpen] = useState(false);
    const [selectedPeminjaman, setSelectedPeminjaman] = useState(null);
    const [peminjamanData, setPeminjamanData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch data from Firebase
    const fetchPeminjaman = async () => {
        setIsLoading(true);
        const result = await getAllPeminjaman();
        if (result.success) {
            setPeminjamanData(result.data);
        } else {
            toast.error('Gagal memuat data', {
                description: result.error
            });
        }
        setIsLoading(false);
    };

    // Load data on mount
    useEffect(() => {
        fetchPeminjaman();
    }, []);

    // Handle submit dari modal
    const handleAddPeminjaman = async (data) => {
        setIsSubmitting(true);
        const result = await addPeminjaman(data);

        if (result.success) {
            toast.success('Berhasil!', {
                description: 'Data peminjaman berhasil ditambahkan.'
            });
            fetchPeminjaman(); // Refresh data
            setIsModalOpen(false);
        } else {
            toast.error('Gagal menambahkan data', {
                description: result.error
            });
        }
        setIsSubmitting(false);
    };

    // Fungsi untuk menghitung durasi dalam hari
    const hitungDurasi = (tglPinjam, tglKembali) => {
        if (!tglPinjam || !tglKembali) return '-';
        const start = new Date(tglPinjam);
        const end = new Date(tglKembali);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return `${diffDays} Hari`;
    };

    // Hitung statistik rekap status
    const statsRekap = {
        total: peminjamanData.length,
        dipinjam: peminjamanData.filter(p => p.status === 'Dipinjam').length,
        terlambat: peminjamanData.filter(p => p.status === 'Terlambat').length,
        kembali: peminjamanData.filter(p => p.status === 'Kembali').length,
    };

    // Filter data berdasarkan pencarian
    const filteredData = peminjamanData.filter(item =>
        item.peminjam?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.judul?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pt-8 md:pt-0">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Data Peminjaman</h2>
                    <p className="text-gray-500 text-sm">Kelola daftar buku yang sedang dipinjam.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={fetchPeminjaman}
                        disabled={isLoading}
                        className="bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition flex items-center gap-2 disabled:opacity-50"
                    >
                        <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition"
                    >
                        <Plus size={16} /> Catat Peminjaman
                    </button>
                </div>
            </div>

            {/* Statistik Rekap */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 rounded-lg border border-blue-100 bg-blue-50">
                    <div className="flex items-center gap-2 text-blue-600 mb-1">
                        <BookOpen size={18} />
                        <span className="text-sm font-medium">Total</span>
                    </div>
                    <p className="text-2xl font-bold text-blue-700">{statsRekap.total}</p>
                </div>
                <div className="p-4 rounded-lg border border-yellow-100 bg-yellow-50">
                    <div className="flex items-center gap-2 text-yellow-600 mb-1">
                        <Clock size={18} />
                        <span className="text-sm font-medium">Dipinjam</span>
                    </div>
                    <p className="text-2xl font-bold text-yellow-700">{statsRekap.dipinjam}</p>
                </div>
                <div className="p-4 rounded-lg border border-red-100 bg-red-50">
                    <div className="flex items-center gap-2 text-red-600 mb-1">
                        <AlertTriangle size={18} />
                        <span className="text-sm font-medium">Terlambat</span>
                    </div>
                    <p className="text-2xl font-bold text-red-700">{statsRekap.terlambat}</p>
                </div>
                <div className="p-4 rounded-lg border border-green-100 bg-green-50">
                    <div className="flex items-center gap-2 text-green-600 mb-1">
                        <BookCheck size={18} />
                        <span className="text-sm font-medium">Kembali</span>
                    </div>
                    <p className="text-2xl font-bold text-green-700">{statsRekap.kembali}</p>
                </div>
            </div>

            {/* Tabel Peminjaman */}
            <div className="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50/50">
                    <h3 className="font-semibold text-gray-700">Daftar Peminjaman</h3>
                    <div className="relative w-full sm:w-auto">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Cari peminjam atau judul..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full sm:w-64 pl-9 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                {/* Loading State */}
                {isLoading ? (
                    <div className="p-12 text-center">
                        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-gray-500">Memuat data...</p>
                    </div>
                ) : (
                    /* Responsive Table */
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3">Judul Buku</th>
                                    <th className="px-6 py-3">Peminjam</th>
                                    <th className="px-6 py-3">Tgl Pinjam</th>
                                    <th className="px-6 py-3">Jatuh Tempo</th>
                                    <th className="px-6 py-3">Durasi</th>
                                    <th className="px-6 py-3">Jaminan</th>
                                    <th className="px-6 py-3">Tgl Pengembalian</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.length > 0 ? (
                                    filteredData.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="bg-white border-b hover:bg-gray-50 cursor-pointer"
                                            onClick={() => {
                                                setSelectedPeminjaman(item);
                                                setIsDetailOpen(true);
                                            }}
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-900">{item.judul}</td>
                                            <td className="px-6 py-4">{item.peminjam}</td>
                                            <td className="px-6 py-4">{item.tgl}</td>
                                            <td className="px-6 py-4">{item.tglKembali}</td>
                                            <td className="px-6 py-4 text-gray-500">{hitungDurasi(item.tgl, item.tglKembali)}</td>
                                            <td className="px-6 py-4 text-gray-500">{item.jaminan}</td>
                                            <td className="px-6 py-4 text-gray-500">{item.status === 'Kembali' ? (item.tglDikembalikan || item.tglKembali) : '-'}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${item.status === 'Dipinjam' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                                    item.status === 'Terlambat' ? 'bg-red-50 text-red-700 border-red-200' :
                                                        'bg-green-50 text-green-700 border-green-200'
                                                    }`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                                            {peminjamanData.length === 0 ? 'Belum ada data peminjaman.' : 'Tidak ada data yang ditemukan.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal Tambah Peminjaman */}
            <PeminjamanModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleAddPeminjaman}
                isSubmitting={isSubmitting}
            />

            {/* Modal Detail Peminjaman */}
            <PeminjamanDetailModal
                isOpen={isDetailOpen}
                onClose={() => {
                    setIsDetailOpen(false);
                    setSelectedPeminjaman(null);
                }}
                data={selectedPeminjaman}
            />
        </>
    );
};

export default Peminjaman;
