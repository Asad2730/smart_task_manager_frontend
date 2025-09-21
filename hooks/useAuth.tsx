'use client';
import { useState, useEffect, createContext, useContext, type ReactNode } from "react";
import { User } from "@/types";

interface IAuthContext {
    user: User | null;
    login: (token: string, userData: User) => void;
    logout: () => void;
    updateUser: (userData: User) => void; 
    isAuthenticated: boolean;
}

const AuthContext = createContext<IAuthContext | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        if (token && userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const login = (token: string, userData: User) => {
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        setUser(null);
    };

    const updateUser = (userData: User) => {
        localStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
    };
    return (
        <AuthContext.Provider value={{ user, login, logout,updateUser, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};