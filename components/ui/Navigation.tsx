'use client';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function Navigation() {
    const { user, logout, isAuthenticated } = useAuth();

    const handleLogout = () => logout();


    return (
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/tasks" className="text-xl font-bold text-black">
                            Smart Task Manager
                        </Link>
                    </div>

                    {isAuthenticated ? (
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700">
                                {user?.name} ({user?.role})
                            </span>
                            <Link href="/tasks" className="text-gray-700 hover:text-blue-500">
                                Tasks
                            </Link>
                            <Link href="/ai-chat" className="text-gray-700 hover:text-blue-500">
                                AI Chat
                            </Link>
                            <Link href="/monthly-summary" className="text-gray-700 hover:text-blue-500">
                                Monthly Summary
                            </Link>
                            <Link href="/profile" className="text-gray-700 hover:text-blue-500">
                                Profile
                            </Link>
                            <Link href="/subscription" className="text-gray-700 hover:text-blue-500">
                                Subscription
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center space-x-4">
                            <Link href="/login" className="text-gray-700 hover:text-blue-500">
                                Login
                            </Link>
                            <Link href="/register" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}