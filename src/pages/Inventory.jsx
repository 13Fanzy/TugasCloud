import React, { useState, useEffect } from 'react';
import { Plus, Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import StokBukuModal from '../components/StokBukuModal';
import { getAllStokBuku, addStokBuku, updateStokBuku, deleteStokBuku, toggleStatusBuku } from '../lib/stokBukuService';
import { useAuth } from '../context/AuthContext';

const Inventory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState(null);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const { user } = useAuth();

    // Fetch data dari Firebase
    const fetchBooks = async () => {
        setLoading(true);
        const result = await getAllStokBuku();
        if (result.success) {
            setBooks(result.data);
        } else {
            toast.error('Gagal memuat data buku: ' + result.error);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    // Filter buku berdasarkan pencarian (case-insensitive)
    const filteredBooks = books.filter(book => {
        const searchLower = searchTerm.toLowerCase();
        const judul = (book.judul || '').toLowerCase();
        const kodeBuku = (book.kode_buku || '').toLowerCase();
        return judul.includes(searchLower) || kodeBuku.includes(searchLower);
    });

    // Handle tambah buku baru
    const handleAddBook = async (data) => {
        setSubmitting(true);
        const result = await addStokBuku(data, user?.email);
        if (result.success) {
            toast.success('Buku berhasil ditambahkan!');
            closeModal();
            fetchBooks(); // Refresh data
        } else {
            toast.error('Gagal menambahkan buku: ' + result.error);
        }
        setSubmitting(false);
    };

    // Handle edit buku
    const handleEditBook = async (data) => {
        setSubmitting(true);
        const result = await updateStokBuku(data.id, data, user?.email);
        if (result.success) {
            toast.success('Buku berhasil diperbarui!');
            closeModal();
            fetchBooks(); // Refresh data
        } else {
            toast.error('Gagal memperbarui buku: ' + result.error);
        }
        setSubmitting(false);
    };

    // Handle delete buku
    const handleDeleteBook = async (id) => {
        setSubmitting(true);
        const result = await deleteStokBuku(id);
        if (result.success) {
            toast.success('Buku berhasil dihapus!');
            closeModal();
            fetchBooks(); // Refresh data
        } else {
            toast.error('Gagal menghapus buku: ' + result.error);
        }
        setSubmitting(false);
    };

    // Handle toggle status buku
    const handleToggleStatus = async (id, currentStatus) => {
        setSubmitting(true);
        const result = await toggleStatusBuku(id, currentStatus, user?.email);
        if (result.success) {
            const statusText = result.newStatus === 'aktif' ? 'diaktifkan' : 'dinonaktifkan';
            toast.success(`Buku berhasil ${statusText}!`);
            // Update local state for immediate UI feedback
            setBooks(prev => prev.map(book =>
                book.id === id ? { ...book, status: result.newStatus } : book
            ));
            // Also update editingBook if it's the same book
            if (editingBook && editingBook.id === id) {
                setEditingBook(prev => ({ ...prev, status: result.newStatus }));
            }
        } else {
            toast.error('Gagal mengubah status buku: ' + result.error);
        }
        setSubmitting(false);
    };

    // Handle submit dari modal (tambah atau edit)
    const handleSubmit = (data) => {
        if (editingBook) {
            handleEditBook(data);
        } else {
            handleAddBook(data);
        }
    };

    // Buka modal untuk tambah buku
    const openAddModal = () => {
        setEditingBook(null);
        setIsModalOpen(true);
    };

    // Buka modal untuk edit buku
    const openEditModal = (book) => {
        setEditingBook(book);
        setIsModalOpen(true);
    };

    // Tutup modal
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingBook(null);
    };

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pt-8 md:pt-0">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Stok Buku</h2>
                    <p className="text-gray-500 text-sm">Kelola inventaris buku perpustakaan.</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="bg-black hover:bg-gray-800 border border-gray-300 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition shadow-sm flex items-center gap-2"
                >
                    <Plus size={16} /> Tambah Buku Baru
                </button>
            </div>

            {/* Search Bar */}
            <div className="mb-6">
                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari judul atau kode buku..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                </div>
            </div>

            {/* Loading State */}
            {loading ? (
                <div className="flex justify-center items-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
                    <span className="ml-2 text-gray-500">Memuat data...</span>
                </div>
            ) : (
                /* Books Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredBooks.length > 0 ? (
                        filteredBooks.map((book) => {
                            const isActive = (book.status || 'aktif') === 'aktif';
                            return (
                                <div
                                    key={book.id}
                                    className={`border rounded-lg p-5 bg-white hover:shadow-md transition ${isActive ? 'border-gray-200' : 'border-gray-300 opacity-60'
                                        }`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-semibold text-gray-900 truncate">{book.judul}</h3>
                                                {!isActive && (
                                                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded">
                                                        Nonaktif
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">Kode: {book.kode_buku}</p>
                                        </div>
                                        <span className={`text-xs font-bold px-2 py-1 rounded ml-2 whitespace-nowrap ${book.stok_tersedia > 0
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                            }`}>
                                            {book.stok_tersedia > 0 ? `${book.stok_tersedia}/${book.stok_total} Tersedia` : 'Habis'}
                                        </span>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-600 flex justify-between items-center">
                                        <span>📍 {book.lokasi}</span>
                                        <button
                                            onClick={() => openEditModal(book)}
                                            className="text-blue-600 text-xs font-medium hover:underline"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="col-span-full text-center py-12 text-gray-500">
                            <p>Tidak ada buku yang ditemukan.</p>
                        </div>
                    )}
                </div>
            )}

            {/* Modal Tambah/Edit Buku */}
            <StokBukuModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                onDelete={handleDeleteBook}
                onToggleStatus={handleToggleStatus}
                editData={editingBook}
                existingBooks={books}
                isLoading={submitting}
            />
        </>
    );
};

export default Inventory;
