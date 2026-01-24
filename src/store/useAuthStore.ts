import { create } from 'zustand';
import { storage } from '../lib/storage';

interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => Promise<void>;
    logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    setUser: (user) => set({ user, isAuthenticated: !!user }),
    setToken: async (token) => {
        if (token) {
            await storage.setItem('userToken', token);
        } else {
            await storage.removeItem('userToken');
        }
        set({ token, isAuthenticated: !!token });
    },
    logout: async () => {
        await storage.removeItem('userToken');
        set({ user: null, token: null, isAuthenticated: false });
    },
}));
