import React from 'react';
import { BookOpen, Calendar, Clock, Shield, CalendarCheck, CheckCircle, AlertCircle, Hourglass, RotateCcw } from 'lucide-react';
import {
    Dialog,
    DialogContent,
} from './ui/dialog';
import { Button } from './ui/button';

const PeminjamanDetailModal = ({ isOpen, onClose, data, onKembalikan, isSubmitting = false }) => {
    if (!data) return null;

    // Cek apakah buku sudah dikembalikan (status di database = 'Kembali')
    const sudahDikembalikan = data.status === 'Kembali';

    // Cek apakah terlambat (untuk tampilan saat belum kembali)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const jatuhTempo = new Date(data.tglKembali);
    jatuhTempo.setHours(0, 0, 0, 0);
    const isTerlambatBelumKembali = today > jatuhTempo && !sudahDikembalikan;

    // Cek apakah dikembalikan telat (tanggal pengembalian > jatuh tempo)
    const isDikembalikanTelat = () => {
        if (!sudahDikembalikan || !data.tglDikembalikan) return false;
        const tglDikembalikan = new Date(data.tglDikembalikan);
        tglDikembalikan.setHours(0, 0, 0, 0);
        return tglDikembalikan > jatuhTempo;
    };

    // Dapatkan status tampilan (berbeda dari status database)
    const getDisplayStatus = () => {
        if (sudahDikembalikan) {
            return isDikembalikanTelat() ? 'DikembalikanTelat' : 'Kembali';
        }
        if (isTerlambatBelumKembali) return 'Terlambat';
        return 'Dipinjam';
    };

    const displayStatus = getDisplayStatus();

    // Fungsi untuk menghitung durasi dalam hari
    const hitungDurasi = (tglPinjam, tglKembali) => {
        const start = new Date(tglPinjam);
        const end = new Date(tglKembali);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    // Format tanggal singkat
    const formatTanggalSingkat = (tanggal) => {
        const options = { day: 'numeric', month: 'short', year: 'numeric' };
        return new Date(tanggal).toLocaleDateString('id-ID', options);
    };

    // Status config untuk tampilan
    const getStatusConfig = (status) => {
        switch (status) {
            case 'Dipinjam':
                return {
                    icon: <Hourglass size={14} />,
                    label: 'Sedang Dipinjam',
                    style: 'bg-yellow-50 text-yellow-700 border-yellow-200'
                };
            case 'Terlambat':
                return {
                    icon: <AlertCircle size={14} />,
                    label: 'Terlambat',
                    style: 'bg-red-50 text-red-700 border-red-200'
                };
            case 'DikembalikanTelat':
                return {
                    icon: <AlertCircle size={14} />,
                    label: 'Dikembalikan (Telat)',
                    style: 'bg-orange-50 text-orange-700 border-orange-200'
                };
            case 'Kembali':
                return {
                    icon: <CheckCircle size={14} />,
                    label: 'Dikembalikan',
                    style: 'bg-green-50 text-green-700 border-green-200'
                };
            default:
                return {
                    icon: null,
                    label: status,
                    style: 'bg-gray-50 text-gray-700 border-gray-200'
                };
        }
    };

    // Handle kembalikan
    const handleKembalikan = () => {
        if (onKembalikan) {
            onKembalikan(data);
        }
    };

    const statusConfig = getStatusConfig(displayStatus);
    const durasi = hitungDurasi(data.tgl, data.tglKembali);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md p-0 overflow-hidden">
                {/* Header Minimalis */}
                <div className="p-6 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-gray-400 text-xs uppercase tracking-wider mb-2">
                                <BookOpen size={14} />
                                <span>Judul Buku</span>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 leading-tight">{data.judul}</h2>
                            {data.kode_buku && (
                                <p className="text-sm text-gray-500 mt-1">Kode: {data.kode_buku}</p>
                            )}
                        </div>
                        {/* Status Badge - sejajar dengan judul di desktop */}
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border shrink-0 self-start sm:self-center ${statusConfig.style}`}>
                            {statusConfig.icon}
                            {statusConfig.label}
                        </span>
                    </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-5">
                    {/* Peminjam Card */}
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                            {data.peminjam.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Peminjam</p>
                            <p className="font-semibold text-gray-900">{data.peminjam}</p>
                        </div>
                    </div>

                    {/* Timeline Tanggal */}
                    <div className="relative">
                        <div className="grid grid-cols-2 gap-4">
                            {/* Tanggal Pinjam */}
                            <div className="relative p-4 bg-blue-50 rounded-xl border border-blue-100">
                                <div className="flex items-center gap-2 text-blue-600 mb-2">
                                    <Calendar size={16} />
                                    <span className="text-xs uppercase tracking-wide font-medium">Tgl Pinjam</span>
                                </div>
                                <p className="font-bold text-gray-900">{formatTanggalSingkat(data.tgl)}</p>
                            </div>

                            {/* Jatuh Tempo */}
                            <div className={`relative p-4 rounded-xl border ${isTerlambatBelumKembali ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-100'}`}>
                                <div className={`flex items-center gap-2 mb-2 ${isTerlambatBelumKembali ? 'text-red-600' : 'text-orange-600'}`}>
                                    <Clock size={16} />
                                    <span className="text-xs uppercase tracking-wide font-medium">Jatuh Tempo</span>
                                </div>
                                <p className="font-bold text-gray-900">{formatTanggalSingkat(data.tglKembali)}</p>
                            </div>
                        </div>

                        {/* Durasi Badge di tengah */}
                        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                            <div className="bg-white border-2 border-gray-200 rounded-full px-3 py-1 shadow-md">
                                <span className="text-xs font-bold text-gray-700">{durasi} Hari</span>
                            </div>
                        </div>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Jaminan */}
                        <div className="p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-2 text-gray-500 mb-2">
                                <Shield size={16} />
                                <span className="text-xs uppercase tracking-wide">Jaminan</span>
                            </div>
                            <p className="font-semibold text-gray-900">{data.jaminan}</p>
                        </div>

                        {/* Tanggal Pengembalian */}
                        <div className={`p-4 rounded-xl ${sudahDikembalikan ? 'bg-green-50' : 'bg-gray-50'}`}>
                            <div className={`flex items-center gap-2 mb-2 ${sudahDikembalikan ? 'text-green-600' : 'text-gray-500'}`}>
                                <CalendarCheck size={16} />
                                <span className="text-xs uppercase tracking-wide">Dikembalikan</span>
                            </div>
                            <p className={`font-semibold ${sudahDikembalikan ? 'text-green-700' : 'text-gray-400'}`}>
                                {sudahDikembalikan ? formatTanggalSingkat(data.tglDikembalikan || new Date()) : 'Belum dikembalikan'}
                            </p>
                        </div>
                    </div>

                    {/* Tombol Pengembalian - hanya tampil jika belum dikembalikan */}
                    {!sudahDikembalikan && onKembalikan && (
                        <Button
                            onClick={handleKembalikan}
                            disabled={isSubmitting}
                            className="w-full bg-green-600 hover:bg-green-700"
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Memproses...
                                </>
                            ) : (
                                <>
                                    <RotateCcw size={16} />
                                    Kembalikan Buku
                                </>
                            )}
                        </Button>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 pb-6">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        className="w-full"
                    >
                        Tutup
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default PeminjamanDetailModal;
