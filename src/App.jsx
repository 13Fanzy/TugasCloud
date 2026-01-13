import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Halaman
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Auth from './pages/Auth';

// Import Layout
import Layout from './components/Layout';

function App() {
  // TODO: Implement Firebase Auth State
  // const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true);

  // Untuk sementara, biarkan akses tanpa login
  // Nanti bisa ditambahkan ProtectedRoute component

  return (
    <Router>
      <Routes>
        {/* Route untuk Halaman Login/Register (Tanpa Sidebar) */}
        <Route path="/login" element={<Auth />} />

        {/* Route untuk Halaman Utama (Dengan Sidebar) */}
        <Route
          path="/"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />

        <Route
          path="/stok"
          element={
            <Layout>
              <Inventory />
            </Layout>
          }
        />

        {/* Redirect jika halaman tidak ditemukan, kembalikan ke Dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
