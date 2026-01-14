import React from 'react';
import { BookOpen, User, Calendar, Clock, Shield, CalendarCheck, CheckCircle, AlertCircle, Hourglass } from 'lucide-react';
import {
    Dialog,
    DialogContent,
} from './ui/dialog';
import { Button } from './ui/button';

const PeminjamanDetailModal = ({ isOpen, onClose, data }) => {
    if (!data) return null;

    // Fungsi untuk menghitung durasi dalam hari
    const hitungDurasi = (tglPinjam, tglKembali) => {
        const start = new Date(tglPinjam);
        const end = new Date(tglKembali);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    // Format tanggal ke format Indonesia
    const formatTanggal = (tanggal) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(tanggal).toLocaleDateString('id-ID', options);
    };

    // Format tanggal singkat
    const formatTanggalSingkat = (tanggal) => {
        const options = { day: 'numeric', month: 'short', year: 'numeric' };
        return new Date(tanggal).toLocaleDateString('id-ID', options);
    };

    // Status config
    const getStatusConfig = (status) => {
        switch (status) {
            case 'Dipinjam':
                return {
                    bg: 'bg-gradient-to-r from-yellow-400 to-orange-400',
                    text: 'text-white',
                    icon: <Hourglass size={16} />,
                    label: 'Sedang Dipinjam'
                };
            case 'Terlambat':
                return {
                    bg: 'bg-gradient-to-r from-red-500 to-rose-500',
                    text: 'text-white',
                    icon: <AlertCircle size={16} />,
                    label: 'Terlambat'
                };
            case 'Kembali':
                return {
                    bg: 'bg-gradient-to-r from-green-500 to-emerald-500',
                    text: 'text-white',
                    icon: <CheckCircle size={16} />,
                    label: 'Sudah Dikembalikan'
                };
            default:
                return {
                    bg: 'bg-gray-500',
                    text: 'text-white',
                    icon: null,
                    label: status
                };
        }
    };

    const statusConfig = getStatusConfig(data.status);
    const durasi = hitungDurasi(data.tgl, data.tglKembali);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md p-0 overflow-hidden">
                {/* Header Minimalis */}
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 text-gray-400 text-xs uppercase tracking-wider mb-2">
                                <BookOpen size={14} />
                                <span>Judul Buku</span>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 leading-tight">{data.judul}</h2>
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className="mt-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${data.status === 'Dipinjam' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' :
                                data.status === 'Terlambat' ? 'bg-red-50 text-red-700 border-red-200' :
                                    'bg-green-50 text-green-700 border-green-200'
                            }`}>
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
                            <div className="relative p-4 bg-orange-50 rounded-xl border border-orange-100">
                                <div className="flex items-center gap-2 text-orange-600 mb-2">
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
                        <div className={`p-4 rounded-xl ${data.status === 'Kembali' ? 'bg-green-50' : 'bg-gray-50'}`}>
                            <div className={`flex items-center gap-2 mb-2 ${data.status === 'Kembali' ? 'text-green-600' : 'text-gray-500'}`}>
                                <CalendarCheck size={16} />
                                <span className="text-xs uppercase tracking-wide">Dikembalikan</span>
                            </div>
                            <p className={`font-semibold ${data.status === 'Kembali' ? 'text-green-700' : 'text-gray-400'}`}>
                                {data.status === 'Kembali' ? formatTanggalSingkat(data.tglKembali) : 'Belum dikembalikan'}
                            </p>
                        </div>
                    </div>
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
