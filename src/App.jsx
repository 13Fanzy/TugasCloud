import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

// Import Halaman
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Peminjaman from './pages/Peminjaman';
import Auth from './pages/Auth';

// Import Layout dan Components
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <Toaster position="top-center" richColors closeButton />
      <AuthProvider>
        <Routes>
          {/* Route untuk Halaman Login/Register (Tanpa Sidebar) */}
          <Route path="/login" element={<Auth />} />

          {/* Route untuk Halaman Utama (Dengan Sidebar) - Protected */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/peminjaman"
            element={
              <ProtectedRoute>
                <Layout>
                  <Peminjaman />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/stok"
            element={
              <ProtectedRoute>
                <Layout>
                  <Inventory />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Redirect jika halaman tidak ditemukan, kembalikan ke Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
