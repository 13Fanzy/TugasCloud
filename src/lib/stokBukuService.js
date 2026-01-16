import { db } from './firebase';
import {
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    orderBy,
    serverTimestamp
} from 'firebase/firestore';

// Collection reference
const COLLECTION_NAME = 'stok_buku';
const stokBukuCollection = collection(db, COLLECTION_NAME);

/**
 * Get all stok buku
 * @returns {Promise<{success: boolean, data?: Array, error?: string}>}
 */
export const getAllStokBuku = async () => {
    try {
        const q = query(stokBukuCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = [];
        querySnapshot.forEach((doc) => {
            data.push({
                id: doc.id,
                ...doc.data()
            });
        });
        return { success: true, data };
    } catch (error) {
        console.error('Error getting stok buku:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get single stok buku by ID
 * @param {string} id - Document ID
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export const getStokBukuById = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
        } else {
            return { success: false, error: 'Data tidak ditemukan' };
        }
    } catch (error) {
        console.error('Error getting stok buku:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Check if kode_buku already exists (case-insensitive)
 * @param {string} kodeBuku - Kode buku to check
 * @param {string|null} excludeId - ID to exclude from check (for editing)
 * @param {Array} existingBooks - Array of existing books
 * @returns {boolean} - true if duplicate exists
 */
export const checkDuplicateKodeBuku = (kodeBuku, excludeId, existingBooks) => {
    const normalizedKode = kodeBuku.toLowerCase().trim();
    return existingBooks.some(book => {
        const bookKode = (book.kode_buku || '').toLowerCase().trim();
        if (excludeId && book.id === excludeId) {
            return false; // Skip the book being edited
        }
        return bookKode === normalizedKode;
    });
};

/**
 * Add new stok buku
 * @param {Object} data - Book data
 * @param {string} userEmail - Email of user who adds the book
 * @returns {Promise<{success: boolean, id?: string, error?: string}>}
 */
export const addStokBuku = async (data, userEmail) => {
    try {
        const docRef = await addDoc(stokBukuCollection, {
            kode_buku: data.kode_buku,
            judul: data.judul,
            stok_total: data.stok_total,
            stok_tersedia: data.stok_tersedia,
            lokasi: data.lokasi,
            status: 'aktif', // Default status aktif saat pertama kali ditambahkan
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            updatedBy: userEmail || 'unknown'
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Error adding stok buku:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Toggle status buku (aktif/nonaktif)
 * @param {string} id - Document ID
 * @param {string} currentStatus - Current status ('aktif' or 'nonaktif')
 * @param {string} userEmail - Email of user who updates
 * @returns {Promise<{success: boolean, newStatus?: string, error?: string}>}
 */
export const toggleStatusBuku = async (id, currentStatus, userEmail) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const newStatus = currentStatus === 'aktif' ? 'nonaktif' : 'aktif';
        await updateDoc(docRef, {
            status: newStatus,
            updatedAt: serverTimestamp(),
            updatedBy: userEmail || 'unknown'
        });
        return { success: true, newStatus };
    } catch (error) {
        console.error('Error toggling status buku:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Update stok buku
 * @param {string} id - Document ID
 * @param {Object} data - Book data to update
 * @param {string} userEmail - Email of user who updates the book
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const updateStokBuku = async (id, data, userEmail) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            kode_buku: data.kode_buku,
            judul: data.judul,
            stok_total: data.stok_total,
            stok_tersedia: data.stok_tersedia,
            lokasi: data.lokasi,
            updatedAt: serverTimestamp(),
            updatedBy: userEmail || 'unknown'
        });
        return { success: true };
    } catch (error) {
        console.error('Error updating stok buku:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Delete stok buku
 * @param {string} id - Document ID
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const deleteStokBuku = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await deleteDoc(docRef);
        return { success: true };
    } catch (error) {
        console.error('Error deleting stok buku:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Get stok buku by kode_buku (case-insensitive)
 * @param {string} kodeBuku - Kode buku to find
 * @returns {Promise<{success: boolean, data?: Object, error?: string}>}
 */
export const getStokBukuByKode = async (kodeBuku) => {
    try {
        const querySnapshot = await getDocs(stokBukuCollection);
        const normalizedKode = kodeBuku.toLowerCase().trim();

        let foundBook = null;
        querySnapshot.forEach((docItem) => {
            const book = docItem.data();
            if ((book.kode_buku || '').toLowerCase().trim() === normalizedKode) {
                foundBook = { id: docItem.id, ...book };
            }
        });

        if (foundBook) {
            return { success: true, data: foundBook };
        } else {
            return { success: false, error: 'Buku tidak ditemukan' };
        }
    } catch (error) {
        console.error('Error getting stok buku by kode:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Kurangi stok tersedia saat buku dipinjam
 * @param {string} kodeBuku - Kode buku yang dipinjam
 * @param {string} userEmail - Email user yang meminjam
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const kurangiStokTersedia = async (kodeBuku, userEmail) => {
    try {
        // Cari buku berdasarkan kode
        const bookResult = await getStokBukuByKode(kodeBuku);
        if (!bookResult.success) {
            return { success: false, error: bookResult.error };
        }

        const book = bookResult.data;

        // Validasi stok tersedia
        if (book.stok_tersedia <= 0) {
            return { success: false, error: 'Stok buku tidak tersedia' };
        }

        // Kurangi stok tersedia
        const docRef = doc(db, COLLECTION_NAME, book.id);
        await updateDoc(docRef, {
            stok_tersedia: book.stok_tersedia - 1,
            updatedAt: serverTimestamp(),
            updatedBy: userEmail || 'system'
        });

        return { success: true };
    } catch (error) {
        console.error('Error mengurangi stok:', error);
        return { success: false, error: error.message };
    }
};

/**
 * Tambah stok tersedia saat buku dikembalikan
 * @param {string} kodeBuku - Kode buku yang dikembalikan
 * @param {string} userEmail - Email user yang mengembalikan
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export const tambahStokTersedia = async (kodeBuku, userEmail) => {
    try {
        // Cari buku berdasarkan kode
        const bookResult = await getStokBukuByKode(kodeBuku);
        if (!bookResult.success) {
            return { success: false, error: bookResult.error };
        }

        const book = bookResult.data;

        // Validasi: stok tersedia tidak boleh melebihi stok total
        if (book.stok_tersedia >= book.stok_total) {
            return { success: false, error: 'Stok tersedia sudah maksimal' };
        }

        // Tambah stok tersedia
        const docRef = doc(db, COLLECTION_NAME, book.id);
        await updateDoc(docRef, {
            stok_tersedia: book.stok_tersedia + 1,
            updatedAt: serverTimestamp(),
            updatedBy: userEmail || 'system'
        });

        return { success: true };
    } catch (error) {
        console.error('Error menambah stok:', error);
        return { success: false, error: error.message };
    }
};
