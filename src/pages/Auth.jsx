import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, ArrowLeft, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { loginUser, registerUser, resetPassword } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';

const Auth = () => {
    const [view, setView] = useState('login'); // 'login', 'register', 'forgot'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();
    const { user, loading, isTokenExpired } = useAuth();

    // Auto-redirect if user is already authenticated
    useEffect(() => {
        if (!loading && user && !isTokenExpired()) {
            navigate('/', { replace: true });
        }
    }, [user, loading, isTokenExpired, navigate]);

    // Reset form when switching views
    const switchView = (newView) => {
        setView(newView);
        setError('');
        setSuccessMessage('');
        setPassword('');
        setConfirmPassword('');
    };

    // Translate Firebase error messages to Indonesian
    const getErrorMessage = (errorCode) => {
        switch (errorCode) {
            case 'auth/email-already-in-use':
                return 'Email sudah terdaftar. Silakan gunakan email lain atau login.';
            case 'auth/invalid-email':
                return 'Format email tidak valid.';
            case 'auth/operation-not-allowed':
                return 'Operasi tidak diizinkan. Hubungi administrator.';
            case 'auth/weak-password':
                return 'Password terlalu lemah. Gunakan minimal 6 karakter.';
            case 'auth/user-disabled':
                return 'Akun telah dinonaktifkan. Hubungi administrator.';
            case 'auth/user-not-found':
                return 'Email tidak terdaftar.';
            case 'auth/wrong-password':
                return 'Password salah.';
            case 'auth/invalid-credential':
                return 'Email atau password salah.';
            case 'auth/too-many-requests':
                return 'Terlalu banyak percobaan. Silakan coba lagi nanti.';
            default:
                return 'Terjadi kesalahan. Silakan coba lagi.';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        try {
            if (view === 'login') {
                // Clear any stale token data before login attempt
                localStorage.removeItem('tokenExpiry');
                localStorage.removeItem('authToken');
                // Login
                await loginUser(email, password);
                navigate('/');
            } else if (view === 'register') {
                // Validate password confirmation
                if (password !== confirmPassword) {
                    setError('Konfirmasi password tidak cocok.');
                    setIsLoading(false);
                    return;
                }
                if (password.length < 6) {
                    setError('Password minimal 6 karakter.');
                    setIsLoading(false);
                    return;
                }
                // Register
                await registerUser(email, password);
                navigate('/');
            } else if (view === 'forgot') {
                // Reset password
                await resetPassword(email);
                setSuccessMessage('Link reset password telah dikirim ke email Anda.');
                setEmail('');
            }
        } catch (err) {
            console.error('Auth error:', err);
            setError(getErrorMessage(err.code));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 px-4 py-8">
            <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-lg p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-full mb-4">
                        <BookOpen className="h-7 w-7 text-blue-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Pustaka<span className="text-blue-600">Kita</span>
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        {view === 'login' && 'Masuk untuk mengelola perpustakaan'}
                        {view === 'register' && 'Daftar akun admin baru'}
                        {view === 'forgot' && 'Reset kata sandi anda'}
                    </p>
                </div>

                {/* Back Button for Forgot Password */}
                {view === 'forgot' && (
                    <button
                        onClick={() => switchView('login')}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4"
                    >
                        <ArrowLeft size={16} />
                        Kembali ke login
                    </button>
                )}

                {/* Error Message */}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                        <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                )}

                {/* Success Message */}
                {successMessage && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm text-green-700">{successMessage}</p>
                    </div>
                )}

                {/* Forms */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            {view === 'forgot' ? 'Masukkan Email Anda' : 'Email'}
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="nama@email.com"
                                required
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Password Field (hidden for forgot password) */}
                    {view !== 'forgot' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Confirm Password Field (only for register) */}
                    {view === 'register' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Konfirmasi Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Forgot Password Link */}
                    {/* {view === 'login' && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => switchView('forgot')}
                                className="text-xs text-blue-600 hover:underline"
                            >
                                Lupa Password?
                            </button>
                        </div>
                    )} */}

                    {/* Action Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-black text-white py-2.5 rounded-md text-sm font-medium hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <>
                                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                Memproses...
                            </>
                        ) : (
                            <>
                                {view === 'login' && 'Masuk'}
                                {view === 'register' && 'Daftar Sekarang'}
                                {view === 'forgot' && 'Kirim Link Reset'}
                            </>
                        )}
                    </button>
                </form>

                {/* Footer Links */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    {view === 'login' ? (
                        <p>
                            Belum punya akun?{' '}
                            <button
                                onClick={() => switchView('register')}
                                className="text-blue-600 font-semibold hover:underline"
                            >
                                Daftar
                            </button>
                        </p>
                    ) : view === 'register' ? (
                        <p>
                            Sudah punya akun?{' '}
                            <button
                                onClick={() => switchView('login')}
                                className="text-blue-600 font-semibold hover:underline"
                            >
                                Login
                            </button>
                        </p>
                    ) : null}
                </div>

            </div>
        </div>
    );
};

export default Auth;
