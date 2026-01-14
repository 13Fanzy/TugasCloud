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
const COLLECTION_NAME = 'peminjaman';
const peminjamanCollection = collection(db, COLLECTION_NAME);

// Get all peminjaman
export const getAllPeminjaman = async () => {
    try {
        const q = query(peminjamanCollection, orderBy('createdAt', 'desc'));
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
        console.error('Error getting peminjaman:', error);
        return { success: false, error: error.message };
    }
};

// Get single peminjaman by ID
export const getPeminjamanById = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return { success: true, data: { id: docSnap.id, ...docSnap.data() } };
        } else {
            return { success: false, error: 'Data tidak ditemukan' };
        }
    } catch (error) {
        console.error('Error getting peminjaman:', error);
        return { success: false, error: error.message };
    }
};

// Add new peminjaman
export const addPeminjaman = async (data) => {
    try {
        const docRef = await addDoc(peminjamanCollection, {
            ...data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Error adding peminjaman:', error);
        return { success: false, error: error.message };
    }
};

// Update peminjaman
export const updatePeminjaman = async (id, data) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(docRef, {
            ...data,
            updatedAt: serverTimestamp()
        });
        return { success: true };
    } catch (error) {
        console.error('Error updating peminjaman:', error);
        return { success: false, error: error.message };
    }
};

// Delete peminjaman
export const deletePeminjaman = async (id) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        await deleteDoc(docRef);
        return { success: true };
    } catch (error) {
        console.error('Error deleting peminjaman:', error);
        return { success: false, error: error.message };
    }
};

// Update status peminjaman (untuk pengembalian)
export const updateStatusPeminjaman = async (id, status, tglDikembalikan = null) => {
    try {
        const docRef = doc(db, COLLECTION_NAME, id);
        const updateData = {
            status,
            updatedAt: serverTimestamp()
        };

        if (tglDikembalikan) {
            updateData.tglDikembalikan = tglDikembalikan;
        }

        await updateDoc(docRef, updateData);
        return { success: true };
    } catch (error) {
        console.error('Error updating status:', error);
        return { success: false, error: error.message };
    }
};
