import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import StokBukuModal from '../components/StokBukuModal';

const Inventory = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBook, setEditingBook] = useState(null);

    // Dummy Data Stok
    const books = [
        { id: 1, judul: "Clean Code", kode: "B001", stok: 5, lokasi: "Rak A1" },
        { id: 2, judul: "The Pragmatic Programmer", kode: "B002", stok: 2, lokasi: "Rak B3" },
        { id: 3, judul: "Introduction to Cloud Computing", kode: "B003", stok: 0, lokasi: "Rak C1" },
        { id: 4, judul: "Laskar Pelangi", kode: "B004", stok: 3, lokasi: "Rak A2" },
        { id: 5, judul: "React for Dummies", kode: "B005", stok: 1, lokasi: "Rak B1" },
        { id: 6, judul: "Filosofi Teras", kode: "B006", stok: 4, lokasi: "Rak C2" },
    ];

    // Filter buku berdasarkan pencarian
    const filteredBooks = books.filter(book =>
        book.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.kode.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Handle tambah buku baru
    const handleAddBook = (data) => {
        console.log('Tambah Buku Baru:', data);
        // TODO: Tambahkan logika untuk menyimpan data ke database/state
        alert('Buku berhasil ditambahkan!');
    };

    // Handle edit buku
    const handleEditBook = (data) => {
        console.log('Edit Buku:', data);
        // TODO: Tambahkan logika untuk update data ke database/state
        alert('Buku berhasil diperbarui!');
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

            {/* Books Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredBooks.length > 0 ? (
                    filteredBooks.map((book) => (
                        <div key={book.id} className="border border-gray-200 rounded-lg p-5 bg-white hover:shadow-md transition">
                            <div className="flex justify-between items-start">
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-gray-900 truncate">{book.judul}</h3>
                                    <p className="text-xs text-gray-500 mt-1">Kode: {book.kode}</p>
                                </div>
                                <span className={`text-xs font-bold px-2 py-1 rounded ml-2 whitespace-nowrap ${book.stok > 0
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-red-100 text-red-700'
                                    }`}>
                                    {book.stok > 0 ? `${book.stok} Tersedia` : 'Habis'}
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
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        <p>Tidak ada buku yang ditemukan.</p>
                    </div>
                )}
            </div>

            {/* Modal Tambah/Edit Buku */}
            <StokBukuModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                editData={editingBook}
            />
        </>
    );
};

export default Inventory;
