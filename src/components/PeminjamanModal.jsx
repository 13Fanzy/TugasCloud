import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, ChevronDown, Check } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from './ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from './ui/select';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { getAllStokBuku } from '../lib/stokBukuService';

const PeminjamanModal = ({ isOpen, onClose, onSubmit, isSubmitting = false }) => {
    const [formData, setFormData] = useState({
        judul: '',
        kode_buku: '',
        peminjam: '',
        tgl: '',
        tglKembali: '',
        jaminan: 'KTM',
        status: 'Dipinjam'
    });

    // State untuk dropdown buku
    const [books, setBooks] = useState([]);
    const [isLoadingBooks, setIsLoadingBooks] = useState(false);
    const [bookSearchTerm, setBookSearchTerm] = useState('');
    const [isBookDropdownOpen, setIsBookDropdownOpen] = useState(false);

    // Reset form saat modal dibuka atau ditutup
    useEffect(() => {
        if (isOpen) {
            // Reset form saat modal dibuka
            setFormData({
                judul: '',
                kode_buku: '',
                peminjam: '',
                tgl: '',
                tglKembali: '',
                jaminan: 'KTM',
                status: 'Dipinjam'
            });
            setBookSearchTerm('');
            setIsBookDropdownOpen(false);
            fetchBooks();
        }
    }, [isOpen]);

    const fetchBooks = async () => {
        setIsLoadingBooks(true);
        const result = await getAllStokBuku();
        if (result.success) {
            // Hanya tampilkan buku yang aktif dan stok tersedia > 0
            const availableBooks = result.data.filter(
                book => (book.status === 'aktif' || !book.status) && book.stok_tersedia > 0
            );
            setBooks(availableBooks);
        }
        setIsLoadingBooks(false);
    };

    // Filter buku berdasarkan pencarian (case-insensitive)
    const filteredBooks = useMemo(() => {
        if (!bookSearchTerm) return books;
        const searchLower = bookSearchTerm.toLowerCase();
        return books.filter(book =>
            (book.judul || '').toLowerCase().includes(searchLower) ||
            (book.kode_buku || '').toLowerCase().includes(searchLower)
        );
    }, [books, bookSearchTerm]);

    // Handle pilih buku dari dropdown
    const handleSelectBook = (book) => {
        setFormData(prev => ({
            ...prev,
            judul: book.judul,
            kode_buku: book.kode_buku
        }));
        setBookSearchTerm('');
        setIsBookDropdownOpen(false);
    };

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle select change
    const handleSelectChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    // Reset form when modal closes
    const handleClose = () => {
        setFormData({
            judul: '',
            kode_buku: '',
            peminjam: '',
            tgl: '',
            tglKembali: '',
            jaminan: 'KTM',
            status: 'Dipinjam'
        });
        setBookSearchTerm('');
        setIsBookDropdownOpen(false);
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Catat Peminjaman Baru</DialogTitle>
                    <DialogDescription>
                        Isi data peminjam dan buku yang dipinjam
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Pilih Buku - Searchable Dropdown */}
                    <div className="space-y-2">
                        <Label>
                            Pilih Buku <span className="text-red-500">*</span>
                        </Label>
                        <div className="relative">
                            <div
                                className="flex items-center justify-between w-full px-3 py-2 border border-gray-200 rounded-md bg-white cursor-pointer hover:border-gray-300 transition"
                                onClick={() => setIsBookDropdownOpen(!isBookDropdownOpen)}
                            >
                                {formData.judul ? (
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900 truncate">{formData.judul}</p>
                                        <p className="text-xs text-gray-500">Kode: {formData.kode_buku}</p>
                                    </div>
                                ) : (
                                    <span className="text-sm text-gray-400">Pilih buku...</span>
                                )}
                                <ChevronDown size={16} className={`text-gray-400 transition-transform ${isBookDropdownOpen ? 'rotate-180' : ''}`} />
                            </div>

                            {/* Dropdown Content */}
                            {isBookDropdownOpen && (
                                <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-64 overflow-hidden">
                                    {/* Search Input */}
                                    <div className="p-2 border-b border-gray-100">
                                        <div className="relative">
                                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                                            <input
                                                type="text"
                                                placeholder="Cari judul atau kode buku..."
                                                value={bookSearchTerm}
                                                onChange={(e) => setBookSearchTerm(e.target.value)}
                                                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                        </div>
                                    </div>

                                    {/* Book List */}
                                    <div className="max-h-48 overflow-y-auto">
                                        {isLoadingBooks ? (
                                            <div className="p-4 text-center text-gray-500 text-sm">
                                                Memuat daftar buku...
                                            </div>
                                        ) : filteredBooks.length > 0 ? (
                                            filteredBooks.map((book) => (
                                                <div
                                                    key={book.id}
                                                    className={`px-3 py-2 cursor-pointer hover:bg-gray-50 flex items-center justify-between ${formData.kode_buku === book.kode_buku ? 'bg-blue-50' : ''
                                                        }`}
                                                    onClick={() => handleSelectBook(book)}
                                                >
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{book.judul}</p>
                                                        <p className="text-xs text-gray-500">
                                                            Kode: {book.kode_buku} • Tersedia: {book.stok_tersedia}
                                                        </p>
                                                    </div>
                                                    {formData.kode_buku === book.kode_buku && (
                                                        <Check size={16} className="text-blue-600" />
                                                    )}
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-4 text-center text-gray-500 text-sm">
                                                {books.length === 0 ? 'Tidak ada buku tersedia' : 'Buku tidak ditemukan'}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        {/* Hidden inputs for form validation */}
                        <input type="hidden" name="judul" value={formData.judul} required />
                    </div>

                    {/* Nama Peminjam */}
                    <div className="space-y-2">
                        <Label htmlFor="peminjam">
                            Nama Peminjam <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="peminjam"
                            name="peminjam"
                            value={formData.peminjam}
                            onChange={handleInputChange}
                            placeholder="Masukkan nama peminjam"
                            required
                        />
                    </div>

                    {/* Grid untuk Tanggal Pinjam dan Tanggal Pengembalian */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Tanggal Pinjam */}
                        <div className="space-y-2">
                            <Label htmlFor="tgl">
                                Tanggal Pinjam <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="tgl"
                                type="date"
                                name="tgl"
                                value={formData.tgl}
                                onChange={handleInputChange}
                                required
                            />
                        </div>

                        {/* Tanggal Pengembalian */}
                        <div className="space-y-2">
                            <Label htmlFor="tglKembali">
                                Tanggal Kembali <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="tglKembali"
                                type="date"
                                name="tglKembali"
                                value={formData.tglKembali}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    {/* Grid untuk Jaminan dan Status */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Jaminan */}
                        <div className="space-y-2">
                            <Label>Jaminan</Label>
                            <Select
                                value={formData.jaminan}
                                onValueChange={(value) => handleSelectChange('jaminan', value)}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih jaminan" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="KTM">KTM</SelectItem>
                                    <SelectItem value="KTP">KTP</SelectItem>
                                    <SelectItem value="SIM">SIM</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Status - Disabled (selalu Dipinjam untuk peminjaman baru) */}
                        <div className="space-y-2">
                            <Label>Status</Label>
                            <Select
                                value={formData.status}
                                disabled={true}
                            >
                                <SelectTrigger className="w-full bg-gray-50 cursor-not-allowed">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Dipinjam">Dipinjam</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <DialogFooter className="pt-4">
                        <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={isSubmitting || !formData.judul}>
                            {isSubmitting ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <Plus size={16} />
                                    Simpan Data
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default PeminjamanModal;
