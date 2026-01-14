import React from 'react';
import { BookOpen, LayoutDashboard, LogOut, Library, Menu, X, ClipboardList, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setIsLoggingOut(false);
        }
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
            {/* Mobile Menu Button */}
            <button
                onClick={toggleMobileMenu}
                className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white border border-gray-200 rounded-lg shadow-sm"
            >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Sidebar */}
            <aside className={`
        fixed md:sticky md:top-0 inset-y-0 left-0 z-40
        w-64 h-screen bg-white border-r border-gray-200 
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 flex flex-col shrink-0
      `}>
                <div className="p-6 border-b border-gray-100">
                    <h1 className="text-xl font-bold flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-blue-600" />
                        <span>Pustaka<span className="text-blue-600">Kita</span></span>
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">Sistem Peminjaman Buku</p>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <SidebarItem
                        icon={<LayoutDashboard size={20} />}
                        text="Dashboard"
                        to="/"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    <SidebarItem
                        icon={<ClipboardList size={20} />}
                        text="Peminjaman"
                        to="/peminjaman"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                    <SidebarItem
                        icon={<Library size={20} />}
                        text="Stok Buku"
                        to="/stok"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                </nav>

                {/* User Info & Logout */}
                <div className="p-4 border-t border-gray-100 space-y-3">
                    {/* User Info */}
                    {user && (
                        <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-lg">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                                {user.email?.charAt(0).toUpperCase() || <User size={16} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-gray-500">Masuk sebagai</p>
                                <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                            </div>
                        </div>
                    )}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="flex items-center gap-3 w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition disabled:opacity-50"
                    >
                        {isLoggingOut ? (
                            <>
                                <span className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></span>
                                Keluar...
                            </>
                        ) : (
                            <>
                                <LogOut size={18} />
                                Logout
                            </>
                        )}
                    </button>
                </div>
            </aside>

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-30 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
                {children}
            </main>
        </div>
    );
};

// Komponen Kecil untuk Item Sidebar dengan NavLink
const SidebarItem = ({ icon, text, to, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium cursor-pointer transition-colors ${isActive
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`
        }
    >
        {icon}
        {text}
    </NavLink>
);

export default Layout;
