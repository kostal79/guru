import { createContext } from "react";
import type { User } from "../types/auth.types";

export interface AuthContextType {
    isAuthenticated: boolean;
    login: (
        accessToken: string,
        refreshToken: string,
        user: User,
        rememberMe: boolean,
    ) => void;
    logout: () => void;
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    refreshSession: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
    undefined,
);