import React, { useState, useEffect } from 'react';
import { Plus, Save } from 'lucide-react';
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

const StokBukuModal = ({ isOpen, onClose, onSubmit, editData = null }) => {
    const [formData, setFormData] = useState({
        judul: '',
        kode: '',
        stok: '',
        lokasi: ''
    });

    // Populate form when editing
    useEffect(() => {
        if (editData) {
            setFormData({
                judul: editData.judul || '',
                kode: editData.kode || '',
                stok: editData.stok?.toString() || '',
                lokasi: editData.lokasi || ''
            });
        } else {
            setFormData({
                judul: '',
                kode: '',
                stok: '',
                lokasi: ''
            });
        }
    }, [editData, isOpen]);

    // Handle input change
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        const submitData = {
            ...formData,
            stok: parseInt(formData.stok, 10) || 0,
            id: editData?.id || null
        };
        onSubmit(submitData);
        // Reset form
        setFormData({
            judul: '',
            kode: '',
            stok: '',
            lokasi: ''
        });
        onClose();
    };

    const isEditing = editData !== null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? 'Edit Data Buku' : 'Tambah Buku Baru'}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing ? 'Perbarui informasi buku' : 'Isi data buku untuk ditambahkan ke inventaris'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                            required
                        />
                    </div>

                    {/* Kode Buku */}
                    <div className="space-y-2">
                        <Label htmlFor="kode">
                            Kode Buku <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="kode"
                            name="kode"
                            value={formData.kode}
                            onChange={handleInputChange}
                            placeholder="Contoh: B001"
                            required
                        />
                    </div>

                    {/* Grid untuk Stok dan Lokasi */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Stok */}
                        <div className="space-y-2">
                            <Label htmlFor="stok">
                                Jumlah Stok <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="stok"
                                type="number"
                                name="stok"
                                value={formData.stok}
                                onChange={handleInputChange}
                                placeholder="0"
                                min="0"
                                required
                            />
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
                                required
                            />
                        </div>
                    </div>

                    <DialogFooter className="pt-4">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Batal
                        </Button>
                        <Button type="submit">
                            {isEditing ? (
                                <>
                                    <Save size={16} />
                                    Simpan Perubahan
                                </>
                            ) : (
                                <>
                                    <Plus size={16} />
                                    Tambah Buku
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default StokBukuModal;
