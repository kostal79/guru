import React, { useState, useEffect, type ReactNode } from "react";
import {
    getAuthData,
    clearAuthData,
    setTokens,
    saveAuthData,
} from "../utils/storage";
import type { User } from "../types/auth.types";
import { authService, initializeAuthService } from "../services/auth";
import { handleApiError } from "../utils/errorHandler";
import { AuthContext } from "./AuthContext";

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [refreshToken, setRefreshToken] = useState<string | null>(null);

    const logout = () => {
        clearAuthData();
        setAccessToken(null);
        setRefreshToken(null);
        setUser(null);
        setIsAuthenticated(false);
    };

    useEffect(() => {
        initializeAuthService(() => accessToken);
    }, [accessToken]);

    useEffect(() => {
        const validateAndRefreshSession = async () => {
            try {
                const userData = await authService.getCurrentUser();
                setUser(userData);
            } catch (error) {
                const apiError = handleApiError(error);

                if (apiError.status === 401) {
                    try {
                        const newTokens = await authService.refreshSession();
                        const rememberMe = getAuthData().rememberMe;

                        setTokens(
                            newTokens.accessToken,
                            newTokens.refreshToken,
                            rememberMe,
                        );
                        setAccessToken(newTokens.accessToken);
                        setRefreshToken(newTokens.refreshToken);

                        const userData = await authService.getCurrentUser();
                        setUser(userData);
                    } catch {
                        logout();
                    }
                } else {
                    logout();
                }
            }
        };
        const checkAuthData = async () => {
            const {
                accessToken: savedToken,
                refreshToken: savedRefresh,
                user: savedUser,
            } = getAuthData();

            if (savedToken && savedRefresh && savedUser) {
                setAccessToken(savedToken);
                setRefreshToken(savedRefresh);
                setUser(savedUser);
                setIsAuthenticated(true);

                await validateAndRefreshSession();
            }
        };

        checkAuthData();
    }, []);

    const login = (
        accessToken: string,
        refreshToken: string,
        user: User,
        rememberMe: boolean,
    ) => {
        saveAuthData(accessToken, refreshToken, user, rememberMe);
        setAccessToken(accessToken);
        setRefreshToken(refreshToken);
        setUser(user);
        setIsAuthenticated(true);
    };

    const refreshSession = async (): Promise<void> => {
        try {
            const newTokens = await authService.refreshSession();
            const rememberMe = getAuthData().rememberMe;

            setTokens(
                newTokens.accessToken,
                newTokens.refreshToken,
                rememberMe,
            );
            setAccessToken(newTokens.accessToken);
            setRefreshToken(newTokens.refreshToken);

            const userData = await authService.getCurrentUser();
            setUser(userData);
        } catch (error) {
            const apiError = handleApiError(error);
            throw apiError;
        }
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                login,
                logout,
                user,
                accessToken,
                refreshToken,
                refreshSession,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
