import React, { useEffect, useRef } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const ProtectedRoute = ({ children }) => {
    const { user, loading, isTokenExpired } = useAuth();
    const location = useLocation();
    const hasShownToast = useRef(false);
    const previousUserRef = useRef(undefined); // undefined = initial state

    // Check token expiry and show toast
    useEffect(() => {
        // Only show toast if:
        // 1. Not loading
        // 2. Haven't shown toast yet
        // 3. User is not authenticated
        if (!loading && !hasShownToast.current && !user) {
            // Check if there was a previous session (token exists in localStorage)
            const hadPreviousSession = localStorage.getItem('tokenExpiry') !== null;

            // Only show "session expired" toast if:
            // - There was a previous user in this session (previousUserRef.current is not undefined)
            // - AND there was a previous session in localStorage
            if (previousUserRef.current !== undefined && hadPreviousSession) {
                hasShownToast.current = true;
                toast.warning('Sesi Anda telah berakhir', {
                    description: 'Token autentikasi telah kadaluarsa. Silakan login kembali.',
                });
            } else if (previousUserRef.current === undefined && !hadPreviousSession) {
                // First time visitor (never logged in before)
                hasShownToast.current = true;
                toast.error('Silakan login terlebih dahulu', {
                    description: 'Anda harus login untuk mengakses halaman ini.',
                });
            }
            // If previousUserRef is undefined but hadPreviousSession exists,
            // it means user just opened the app after session expired - don't show toast yet
            // The toast will be shown after the Auth page redirects back
        }

        // Track previous user state (only update to non-undefined after first check)
        if (previousUserRef.current === undefined && !loading) {
            previousUserRef.current = user;
        } else if (previousUserRef.current !== undefined) {
            previousUserRef.current = user;
        }
    }, [user, loading]);

    // Reset toast flag when user successfully logs in
    useEffect(() => {
        if (user && !isTokenExpired()) {
            hasShownToast.current = false;
            previousUserRef.current = user;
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
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;
