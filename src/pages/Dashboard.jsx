import React, { useEffect, useState } from 'react';
import { BookOpen, BookCheck, Clock, AlertTriangle, Library } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

const Dashboard = () => {
    const [quote, setQuote] = useState({ content: "Loading quote...", author: "" });

    // Mengambil Quote dari API (Wajib Tugas)
    useEffect(() => {
        fetch('https://quotes.liupurnomo.com/')
            .then(res => res.json())
            .then(data => setQuote({ content: data.quote, author: data.author || 'Unknown' }))
            .catch(err => setQuote({ content: "Gagal memuat kutipan.", author: "-" }));
    }, []);

    // Dummy Data Peminjaman untuk statistik
    const peminjamanData = [
        { id: 1, status: "Dipinjam" },
        { id: 2, status: "Terlambat" },
        { id: 3, status: "Kembali" },
        { id: 4, status: "Dipinjam" },
        { id: 5, status: "Kembali" },
        { id: 6, status: "Dipinjam" },
        { id: 7, status: "Terlambat" },
        { id: 8, status: "Kembali" },
    ];

    // Dummy Data Stok Buku
    const bukuData = [
        { id: 1, stok: 5 },
        { id: 2, stok: 2 },
        { id: 3, stok: 0 },
        { id: 4, stok: 3 },
        { id: 5, stok: 1 },
        { id: 6, stok: 4 },
    ];

    // Hitung statistik peminjaman
    const statsPeminjaman = {
        dipinjam: peminjamanData.filter(p => p.status === 'Dipinjam').length,
        terlambat: peminjamanData.filter(p => p.status === 'Terlambat').length,
        kembali: peminjamanData.filter(p => p.status === 'Kembali').length,
        total: peminjamanData.length
    };

    // Hitung statistik stok buku
    const statsStok = {
        total: bukuData.length,
        tersedia: bukuData.filter(b => b.stok > 0).length,
        habis: bukuData.filter(b => b.stok === 0).length,
        totalBuku: bukuData.reduce((acc, b) => acc + b.stok, 0)
    };

    return (
        <>
            {/* Header */}
            <div className="mb-8 pt-8 md:pt-0">
                <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-gray-500 text-sm">Ringkasan statistik perpustakaan.</p>
            </div>

            {/* Quote Card (Requirements: External API) - Using Shadcn Card */}
            <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold text-blue-800 flex items-center gap-2">
                        💡 Quote of the Day
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <blockquote className="text-lg font-medium text-gray-800 italic">
                        "{quote.content}"
                    </blockquote>
                    <CardDescription className="mt-2 text-right text-gray-500">
                        — {quote.author}
                    </CardDescription>
                </CardContent>
            </Card>

            {/* Statistik Peminjaman */}
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-blue-600" />
                    Statistik Peminjaman
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                        icon={<BookOpen size={24} />}
                        label="Total Transaksi"
                        value={statsPeminjaman.total}
                        color="blue"
                    />
                    <StatCard
                        icon={<Clock size={24} />}
                        label="Sedang Dipinjam"
                        value={statsPeminjaman.dipinjam}
                        color="yellow"
                    />
                    <StatCard
                        icon={<AlertTriangle size={24} />}
                        label="Terlambat"
                        value={statsPeminjaman.terlambat}
                        color="red"
                    />
                    <StatCard
                        icon={<BookCheck size={24} />}
                        label="Sudah Kembali"
                        value={statsPeminjaman.kembali}
                        color="green"
                    />
                </div>
            </div>

            {/* Statistik Stok Buku */}
            <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Library size={20} className="text-indigo-600" />
                    Statistik Stok Buku
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard
                        icon={<Library size={24} />}
                        label="Total Judul"
                        value={statsStok.total}
                        color="indigo"
                    />
                    <StatCard
                        icon={<BookOpen size={24} />}
                        label="Total Eksemplar"
                        value={statsStok.totalBuku}
                        color="purple"
                    />
                    <StatCard
                        icon={<BookCheck size={24} />}
                        label="Judul Tersedia"
                        value={statsStok.tersedia}
                        color="green"
                    />
                    <StatCard
                        icon={<AlertTriangle size={24} />}
                        label="Stok Habis"
                        value={statsStok.habis}
                        color="red"
                    />
                </div>
            </div>
        </>
    );
};

// Komponen Statistik Card - Using Shadcn Card
const StatCard = ({ icon, label, value, color }) => {
    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600 border-blue-100',
        yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
        red: 'bg-red-50 text-red-600 border-red-100',
        green: 'bg-green-50 text-green-600 border-green-100',
        indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
        purple: 'bg-purple-50 text-purple-600 border-purple-100',
    };

    return (
        <Card className={`py-4 transition hover:shadow-md ${colorClasses[color]}`}>
            <CardContent className="p-0 px-4">
                <div className="flex items-center gap-3 mb-2">
                    {icon}
                </div>
                <p className="text-3xl font-bold">{value}</p>
                <p className="text-sm opacity-75 mt-1">{label}</p>
            </CardContent>
        </Card>
    );
};

export default Dashboard;
