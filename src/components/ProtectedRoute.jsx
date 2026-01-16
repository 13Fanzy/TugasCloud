import React, { useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const ProtectedRoute = ({ children }) => {
    const { user, loading, isTokenExpired } = useAuth();
    const location = useLocation();
    const hasShownToast = useRef(false);

    // Check token expiry and show toast
    useEffect(() => {
        if (!loading && !hasShownToast.current) {
            // User is not authenticated
            if (!user) {
                hasShownToast.current = true;
                // Check if there was a previous session (token exists in localStorage but expired)
                const hadPreviousSession = localStorage.getItem('tokenExpiry') !== null;

                if (hadPreviousSession) {
                    toast.warning('Sesi Anda telah berakhir', {
                        description: 'Token autentikasi telah kadaluarsa. Silakan login kembali.',
                    });
                } else {
                    toast.error('Silakan login terlebih dahulu', {
                        description: 'Anda harus login untuk mengakses halaman ini.',
                    });
                }
            } else if (isTokenExpired()) {
                hasShownToast.current = true;
                toast.warning('Sesi Anda telah berakhir', {
                    description: 'Token autentikasi telah kadaluarsa. Silakan login kembali.',
                });
            }
        }
    }, [user, loading, isTokenExpired]);

    // Reset toast flag when user changes
    useEffect(() => {
        if (user && !isTokenExpired()) {
            hasShownToast.current = false;
        }
    }, [user, isTokenExpired]);

    // Show loading spinner while checking auth
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Memuat...</p>
                </div>
            </div>
        );
    }

    // Redirect to login if not authenticated or token expired
    if (!user || isTokenExpired()) {
        // Save the attempted URL for redirecting after login
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;
