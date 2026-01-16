import React, { useState, useEffect } from 'react';
import { Plus, Save, AlertCircle, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

const StokBukuModal = ({
    isOpen,
    onClose,
    onSubmit,
    onDelete,
    onToggleStatus,
    editData = null,
    existingBooks = [],
    isLoading = false
}) => {
    const [formData, setFormData] = useState({
        judul: '',
        kode_buku: '',
        stok_total: '',
        stok_tersedia: '',
        lokasi: ''
    });
    const [errors, setErrors] = useState({});

    // Populate form when editing
    useEffect(() => {
        if (editData) {
            setFormData({
                judul: editData.judul || '',
                kode_buku: editData.kode_buku || '',
                stok_total: editData.stok_total?.toString() || '',
                stok_tersedia: editData.stok_tersedia?.toString() || '',
                lokasi: editData.lokasi || ''
            });
        } else {
            setFormData({
                judul: '',
                kode_buku: '',
                stok_total: '',
                stok_tersedia: '',
                lokasi: ''
            });
        }
        setErrors({});
    }, [editData, isOpen]);

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        // Check required fields
        if (!formData.judul.trim()) {
            newErrors.judul = 'Judul buku wajib diisi';
        }
        if (!formData.kode_buku.trim()) {
            newErrors.kode_buku = 'Kode buku wajib diisi';
        }
        if (!formData.stok_total || parseInt(formData.stok_total) < 0) {
            newErrors.stok_total = 'Stok total wajib diisi dan tidak boleh negatif';
        }
        if (!formData.stok_tersedia || parseInt(formData.stok_tersedia) < 0) {
            newErrors.stok_tersedia = 'Stok tersedia wajib diisi dan tidak boleh negatif';
        }
        if (!formData.lokasi.trim()) {
            newErrors.lokasi = 'Lokasi rak wajib diisi';
        }

        // Validate stok_tersedia <= stok_total
        const stokTotal = parseInt(formData.stok_total) || 0;
        const stokTersedia = parseInt(formData.stok_tersedia) || 0;
        if (stokTersedia > stokTotal) {
            newErrors.stok_tersedia = 'Stok tersedia tidak boleh lebih dari stok total';
        }

        // Check duplicate kode_buku (case-insensitive)
        const normalizedKode = formData.kode_buku.toLowerCase().trim();
        const isDuplicate = existingBooks.some(book => {
            const bookKode = (book.kode_buku || '').toLowerCase().trim();
            // When editing, exclude the current book from duplicate check
            if (editData && book.id === editData.id) {
                return false;
            }
            return bookKode === normalizedKode;
        });

        if (isDuplicate) {
            newErrors.kode_buku = 'Kode buku sudah digunakan';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const submitData = {
            ...formData,
            stok_total: parseInt(formData.stok_total, 10) || 0,
            stok_tersedia: parseInt(formData.stok_tersedia, 10) || 0,
            id: editData?.id || null
        };
        onSubmit(submitData);
    };

    // Handle delete
    const handleDelete = () => {
        if (editData && onDelete) {
            if (window.confirm(`Apakah Anda yakin ingin menghapus buku "${editData.judul}"?`)) {
                onDelete(editData.id);
            }
        }
    };

    // Handle toggle status
    const handleToggleStatus = () => {
        if (editData && onToggleStatus) {
            onToggleStatus(editData.id, editData.status || 'aktif');
        }
    };

    const isEditing = editData !== null;
    const currentStatus = editData?.status || 'aktif';
    const isActive = currentStatus === 'aktif';

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="flex flex-row items-start justify-between">
                    <div>
                        <DialogTitle>
                            {isEditing ? 'Edit Data Buku' : 'Tambah Buku Baru'}
                        </DialogTitle>
                        <DialogDescription>
                            {isEditing ? 'Perbarui informasi buku' : 'Isi data buku untuk ditambahkan ke inventaris'}
                        </DialogDescription>
                    </div>
                    {isEditing && (
                        <button
                            type="button"
                            onClick={handleToggleStatus}
                            disabled={isLoading}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${isActive
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                }`}
                            title={isActive ? 'Nonaktifkan buku' : 'Aktifkan buku'}
                        >
                            {isActive ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                            {isActive ? 'Aktif' : 'Nonaktif'}
                        </button>
                    )}
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Kode Buku */}
                    <div className="space-y-2">
                        <Label htmlFor="kode_buku">
                            Kode Buku <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="kode_buku"
                            name="kode_buku"
                            value={formData.kode_buku}
                            onChange={handleInputChange}
                            placeholder="Contoh: BK-001"
                            className={errors.kode_buku ? 'border-red-500' : ''}
                            disabled={isLoading}
                        />
                        {errors.kode_buku && (
                            <p className="text-red-500 text-xs flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.kode_buku}
                            </p>
                        )}
                    </div>

                    {/* Judul Buku */}
                    <div className="space-y-2">
                        <Label htmlFor="judul">
                            Judul Buku <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="judul"
                            name="judul"
                            value={formData.judul}
                            onChange={handleInputChange}
                            placeholder="Masukkan judul buku"
                            className={errors.judul ? 'border-red-500' : ''}
                            disabled={isLoading}
                        />
                        {errors.judul && (
                            <p className="text-red-500 text-xs flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.judul}
                            </p>
                        )}
                    </div>

                    {/* Grid untuk Stok Total dan Stok Tersedia */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Stok Total */}
                        <div className="space-y-2">
                            <Label htmlFor="stok_total">
                                Stok Total <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="stok_total"
                                type="number"
                                name="stok_total"
                                value={formData.stok_total}
                                onChange={handleInputChange}
                                placeholder="0"
                                min="0"
                                className={errors.stok_total ? 'border-red-500' : ''}
                                disabled={isLoading}
                            />
                            {errors.stok_total && (
                                <p className="text-red-500 text-xs flex items-center gap-1">
                                    <AlertCircle size={12} /> {errors.stok_total}
                                </p>
                            )}
                        </div>

                        {/* Stok Tersedia */}
                        <div className="space-y-2">
                            <Label htmlFor="stok_tersedia">
                                Stok Tersedia <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="stok_tersedia"
                                type="number"
                                name="stok_tersedia"
                                value={formData.stok_tersedia}
                                onChange={handleInputChange}
                                placeholder="0"
                                min="0"
                                className={errors.stok_tersedia ? 'border-red-500' : ''}
                                disabled={isLoading}
                            />
                            {errors.stok_tersedia && (
                                <p className="text-red-500 text-xs flex items-center gap-1">
                                    <AlertCircle size={12} /> {errors.stok_tersedia}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Lokasi */}
                    <div className="space-y-2">
                        <Label htmlFor="lokasi">
                            Lokasi Rak <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="lokasi"
                            name="lokasi"
                            value={formData.lokasi}
                            onChange={handleInputChange}
                            placeholder="Contoh: Rak A1"
                            className={errors.lokasi ? 'border-red-500' : ''}
                            disabled={isLoading}
                        />
                        {errors.lokasi && (
                            <p className="text-red-500 text-xs flex items-center gap-1">
                                <AlertCircle size={12} /> {errors.lokasi}
                            </p>
                        )}
                    </div>

                    <DialogFooter className="pt-4">
                        <div className="flex items-center gap-2 w-full justify-between">
                            <div>
                                {isEditing && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={handleDelete}
                                        disabled={isLoading}
                                        className="text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200"
                                    >
                                        <Trash2 size={16} />
                                        Hapus
                                    </Button>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                                <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
                                    Batal
                                </Button>
                                <Button type="submit" disabled={isLoading}>
                                    {isLoading ? (
                                        'Menyimpan...'
                                    ) : isEditing ? (
                                        <>
                                            <Save size={16} />
                                            Simpan
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={16} />
                                            Tambah Buku
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default StokBukuModal;
