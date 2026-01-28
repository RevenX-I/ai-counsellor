"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Define User type to match backend
export interface User {
    id: number;
    email: string;
    full_name: string;
    is_onboarded: boolean;
    journey_stage: number; // 0=Onboarding, 1=Dashboard, etc.
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (token: string) => void;
    logout: () => void;
    refreshUser: () => Promise<void>;
    completeOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Mock fetch user for now to verify logic
        async function loadUser() {
            try {
                // TODO: Replace with real API call to /auth/me
                // const res = await fetch('/api/auth/me'); ...
                // setUser(data);

                // Simulating loading for now
                setTimeout(() => {
                    setIsLoading(false);
                }, 1000);
            } catch (error) {
                console.error("Failed to load user", error);
                setIsLoading(false);
            }
        }
        loadUser();
    }, []);

    const login = (token: string) => {
        // Save token, fetch user
        setIsLoading(true);
        setTimeout(() => {
            // Mock user
            setUser({
                id: 1,
                email: "test@example.com",
                full_name: "Test User",
                is_onboarded: false,
                journey_stage: 0
            });
            setIsLoading(false);
            router.push('/onboarding');
        }, 500);
    };

    const logout = () => {
        setUser(null);
        router.push('/login');
    };

    const refreshUser = async () => {
        // TODO: Re-fetch user to update stage
    }

    const completeOnboarding = () => {
        // Mock update: promote user to Stage 1
        if (user) {
            setUser({
                ...user,
                is_onboarded: true,
                journey_stage: 1
            });
            // In real app, this would happen after API success and refreshUser()
        }
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, refreshUser, completeOnboarding }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
