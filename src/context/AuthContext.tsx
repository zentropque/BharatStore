'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Order } from '@/types';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string) => Promise<void>;
    logout: () => void;
    updateUser: (data: Partial<User>) => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for demo purposes
const MOCK_USER: User = {
    id: 'usr-123456',
    email: 'customer@example.com',
    firstName: 'Rahul',
    lastName: 'Sharma',
    phone: '+91 9876543210',
    orders: [],
    addresses: [
        {
            id: 'addr-1',
            fullName: 'Rahul Sharma',
            phone: '+91 9876543210',
            addressLine1: 'Flat 402, Sunshine Apartments',
            addressLine2: 'HBR Layout',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560043',
            isDefault: true,
        }
    ],
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Check local storage for session
        const savedSession = localStorage.getItem('bharatshop_session');
        if (savedSession) {
            setUser(MOCK_USER);
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string) => {
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        setUser({ ...MOCK_USER, email });
        localStorage.setItem('bharatshop_session', 'true');
        setIsLoading(false);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('bharatshop_session');
    };

    const updateUser = (data: Partial<User>) => {
        if (user) {
            setUser({ ...user, ...data });
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            login,
            logout,
            updateUser,
            isLoading
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
