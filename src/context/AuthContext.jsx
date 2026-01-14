import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, onAuthStateChanged, logoutUser } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

// Create Auth Context
const AuthContext = createContext(null);

// Auth Provider Component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Listen for auth state changes
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // Get token and store it
                const token = await firebaseUser.getIdToken();
                const tokenResult = await firebaseUser.getIdTokenResult();

                // Store tokens in localStorage
                localStorage.setItem('authToken', token);
                localStorage.setItem('refreshToken', firebaseUser.refreshToken);
                localStorage.setItem('tokenExpiry', tokenResult.expirationTime);
                localStorage.setItem('userEmail', firebaseUser.email);
                localStorage.setItem('userId', firebaseUser.uid);

                setUser({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    displayName: firebaseUser.displayName,
                    token: token,
                    refreshToken: firebaseUser.refreshToken,
                    tokenExpiry: tokenResult.expirationTime
                });
            } else {
                // Clear tokens from localStorage
                localStorage.removeItem('authToken');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('tokenExpiry');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userId');
                setUser(null);
            }
            setLoading(false);
        });

        // Cleanup subscription
        return () => unsubscribe();
    }, []);

    // Check if token is expired
    const isTokenExpired = () => {
        const tokenExpiry = localStorage.getItem('tokenExpiry');
        if (!tokenExpiry) return true;

        const expiryDate = new Date(tokenExpiry);
        const now = new Date();
        return now >= expiryDate;
    };

    // Refresh token if needed
    const refreshTokenIfNeeded = async () => {
        if (auth.currentUser) {
            try {
                const token = await auth.currentUser.getIdToken(true); // Force refresh
                const tokenResult = await auth.currentUser.getIdTokenResult();

                localStorage.setItem('authToken', token);
                localStorage.setItem('tokenExpiry', tokenResult.expirationTime);

                setUser(prev => ({
                    ...prev,
                    token: token,
                    tokenExpiry: tokenResult.expirationTime
                }));

                return token;
            } catch (error) {
                console.error('Error refreshing token:', error);
                await logout();
                return null;
            }
        }
        return null;
    };

    // Logout function
    const logout = async () => {
        try {
            await logoutUser();
            localStorage.removeItem('authToken');
            localStorage.removeItem('refreshToken');
            localStorage.removeItem('tokenExpiry');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userId');
            setUser(null);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    // Get current token (refresh if expired)
    const getToken = async () => {
        if (isTokenExpired()) {
            return await refreshTokenIfNeeded();
        }
        return localStorage.getItem('authToken');
    };

    const value = {
        user,
        loading,
        logout,
        isTokenExpired,
        refreshTokenIfNeeded,
        getToken,
        isAuthenticated: !!user && !isTokenExpired()
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
