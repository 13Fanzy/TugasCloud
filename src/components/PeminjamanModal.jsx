import React, { useState } from 'react';
import { Plus } from 'lucide-react';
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

const PeminjamanModal = ({ isOpen, onClose, onSubmit, isSubmitting = false }) => {
    const [formData, setFormData] = useState({
        judul: '',
        peminjam: '',
        tgl: '',
        tglKembali: '',
        jaminan: 'KTM',
        status: 'Dipinjam'
    });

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
        // Reset form after successful submit (handled by parent component)
    };

    // Reset form when modal closes
    const handleClose = () => {
        setFormData({
            judul: '',
            peminjam: '',
            tgl: '',
            tglKembali: '',
            jaminan: 'KTM',
            status: 'Dipinjam'
        });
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

                    {/* Status */}
                    <div className="space-y-2">
                        <Label>Status</Label>
                        <Select
                            value={formData.status}
                            onValueChange={(value) => handleSelectChange('status', value)}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Pilih status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Dipinjam">Dipinjam</SelectItem>
                                <SelectItem value="Kembali">Kembali</SelectItem>
                                <SelectItem value="Terlambat">Terlambat</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <DialogFooter className="pt-4">
                        <Button type="button" variant="outline" onClick={handleClose} disabled={isSubmitting}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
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
