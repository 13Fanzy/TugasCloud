import React, { useEffect, useState } from 'react';
import { Plus, Search } from 'lucide-react';

const Dashboard = () => {
    const [quote, setQuote] = useState({ content: "Loading quote...", author: "" });
    const [searchTerm, setSearchTerm] = useState('');

    // Mengambil Quote dari API (Wajib Tugas)
    useEffect(() => {
        fetch('https://quotes.liupurnomo.com/')
            .then(res => res.json())
            .then(data => setQuote({ content: data.quote, author: data.author || 'Unknown' }))
            .catch(err => setQuote({ content: "Gagal memuat kutipan.", author: "-" }));
    }, []);

    // Dummy Data Peminjaman (Sesuai Studi Kasus Kelompok 3)
    const peminjamanData = [
        { id: 1, judul: "Laskar Pelangi", peminjam: "Budi Santoso", tgl: "2023-10-01", durasi: "7 Hari", jaminan: "KTM", status: "Dipinjam" },
        { id: 2, judul: "React for Dummies", peminjam: "Siti Aminah", tgl: "2023-10-02", durasi: "3 Hari", jaminan: "KTP", status: "Terlambat" },
        { id: 3, judul: "Filosofi Teras", peminjam: "Andi Saputra", tgl: "2023-10-05", durasi: "5 Hari", jaminan: "SIM", status: "Kembali" },
    ];

    // Filter data berdasarkan pencarian
    const filteredData = peminjamanData.filter(item =>
        item.peminjam.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.judul.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pt-8 md:pt-0">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
                    <p className="text-gray-500 text-sm">Ringkasan aktivitas peminjaman buku.</p>
                </div>
                <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition">
                    <Plus size={16} /> Catat Peminjaman
                </button>
            </div>

            {/* Quote Card (Requirements: External API) */}
            <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl">
                <h3 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-2">
                    💡 Quote of the Day
                </h3>
                <blockquote className="text-lg font-medium text-gray-800 italic">
                    "{quote.content}"
                </blockquote>
                <p className="text-sm text-gray-500 mt-2 text-right">— {quote.author}</p>
            </div>

            {/* Tabel Peminjaman (Requirements: 6 Fields) */}
            <div className="border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50/50">
                    <h3 className="font-semibold text-gray-700">Data Peminjaman Terbaru</h3>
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

                {/* Responsive Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3">Judul Buku</th>
                                <th className="px-6 py-3">Peminjam</th>
                                <th className="px-6 py-3">Tgl Pinjam</th>
                                <th className="px-6 py-3">Durasi</th>
                                <th className="px-6 py-3">Jaminan</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.length > 0 ? (
                                filteredData.map((item) => (
                                    <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{item.judul}</td>
                                        <td className="px-6 py-4">{item.peminjam}</td>
                                        <td className="px-6 py-4">{item.tgl}</td>
                                        <td className="px-6 py-4">{item.durasi}</td>
                                        <td className="px-6 py-4 text-gray-500">{item.jaminan}</td>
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
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                        Tidak ada data yang ditemukan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default Dashboard;
