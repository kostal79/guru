import axios, {
    AxiosError,
    type AxiosResponse,
    type InternalAxiosRequestConfig,
} from "axios";
import type {
    LoginCredentials,
    LoginResponse,
    RefreshTokenResponse,
    User,
} from "../types/auth.types";
import { handleApiError, isAxiosError } from "../utils/errorHandler";

const API_BASE_URL = "api/auth";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

let getAccessTokenFn: () => string | null = () => null;

export const initializeAuthService = (getAccessToken: () => string | null) => {
    getAccessTokenFn = getAccessToken;
};

api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = getAccessTokenFn();
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    },
);

const isUnauthorizedError = (error: unknown): boolean => {
    return isAxiosError(error) && error.response?.status === 401;
};

export const authService = {
    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        try {
            const response: AxiosResponse<LoginResponse> = await api.post(
                "/login",
                credentials,
            );
            return response.data;
        } catch (error) {
            const apiError = handleApiError(error);
            throw apiError;
        }
    },

    getCurrentUser: async (): Promise<User> => {
        try {
            const response: AxiosResponse<User> = await api.get("/me");
            return response.data;
        } catch (error) {
            if (isUnauthorizedError(error)) {
                throw {
                    message: "Сессия истекла, требуется повторная авторизация",
                    status: 401,
                };
            }
            throw handleApiError(error);
        }
    },

    refreshSession: async (): Promise<RefreshTokenResponse> => {
        try {
            const response: AxiosResponse<RefreshTokenResponse> =
                await api.post("/refresh");
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },
};
