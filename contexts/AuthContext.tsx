import { createContext } from 'react';

export interface User {
    id: string;
    email: string;
    firstname?: string;
    lastname?: string;
    role?: string;
    avatar?: string;
}

export interface AuthContextType {
    user: User | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    refreshToken: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
