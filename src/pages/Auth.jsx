import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Mail, Lock, ArrowLeft } from 'lucide-react';

const Auth = () => {
    const [view, setView] = useState('login'); // 'login', 'register', 'forgot'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // TODO: Implement Firebase authentication logic here
        // Untuk sementara, langsung redirect ke dashboard
        setTimeout(() => {
            setIsLoading(false);
            if (view === 'login' || view === 'register') {
                navigate('/');
            } else {
                // Reset password logic
                alert('Link reset password telah dikirim ke email Anda.');
                setView('login');
            }
        }, 1000);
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
                        onClick={() => setView('login')}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-4"
                    >
                        <ArrowLeft size={16} />
                        Kembali ke login
                    </button>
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
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    )}

                    {/* Forgot Password Link */}
                    {view === 'login' && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setView('forgot')}
                                className="text-xs text-blue-600 hover:underline"
                            >
                                Lupa Password?
                            </button>
                        </div>
                    )}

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
                                onClick={() => setView('register')}
                                className="text-blue-600 font-semibold hover:underline"
                            >
                                Daftar
                            </button>
                        </p>
                    ) : view === 'register' ? (
                        <p>
                            Sudah punya akun?{' '}
                            <button
                                onClick={() => setView('login')}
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
