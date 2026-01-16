import React, { useEffect, useState } from 'react';
import { BookOpen, BookCheck, Clock, AlertTriangle, Library } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { getAllPeminjaman } from '../lib/peminjamanService';
import { getAllStokBuku } from '../lib/stokBukuService';

const Dashboard = () => {
    const [quote, setQuote] = useState({ content: "Loading quote...", author: "" });
    const [peminjamanData, setPeminjamanData] = useState([]);
    const [bukuData, setBukuData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Mengambil Quote dari API
    useEffect(() => {
        fetch('/api/quotes/random')
            .then(res => res.json())
            .then(response => {
                if (response.status === 'SUCCESS' && response.data) {
                    setQuote({
                        content: response.data.text,
                        author: response.data.author || 'Unknown'
                    });
                } else {
                    setQuote({ content: "Gagal memuat kutipan.", author: "-" });
                }
            })
            .catch(err => {
                console.error("Error:", err);
                setQuote({ content: "Gagal memuat kutipan.", author: "-" });
            });
    }, []);

    // Fetch data peminjaman dan stok buku dari Firebase
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);

            // Fetch peminjaman
            const peminjamanResult = await getAllPeminjaman();
            if (peminjamanResult.success) {
                setPeminjamanData(peminjamanResult.data);
            }

            // Fetch stok buku
            const bukuResult = await getAllStokBuku();
            if (bukuResult.success) {
                setBukuData(bukuResult.data);
            }

            setIsLoading(false);
        };

        fetchData();
    }, []);

    // Helper: cek apakah peminjaman terlambat
    const isTerlambat = (item) => {
        if (item.status === 'Kembali') return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const jatuhTempo = new Date(item.tglKembali);
        jatuhTempo.setHours(0, 0, 0, 0);
        return today > jatuhTempo;
    };

    // Hitung statistik peminjaman
    const statsPeminjaman = {
        dipinjam: peminjamanData.filter(p => p.status === 'Dipinjam').length,
        terlambat: peminjamanData.filter(p => p.status === 'Dipinjam' && isTerlambat(p)).length,
        kembali: peminjamanData.filter(p => p.status === 'Kembali').length,
        total: peminjamanData.length
    };

    // Hitung statistik stok buku
    const statsStok = {
        total: bukuData.length,
        tersedia: bukuData.filter(b => b.stok_tersedia > 0).length,
        habis: bukuData.filter(b => b.stok_tersedia === 0).length,
        totalBuku: bukuData.reduce((acc, b) => acc + (b.stok_total || 0), 0)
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
                    {isLoading && <span className="text-xs text-gray-400 font-normal">(Memuat...)</span>}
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
