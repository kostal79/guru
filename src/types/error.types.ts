export interface ApiError {
    message: string;
    status?: number;
    field?: string;
    errors?: Record<string, string[]>;
}

export interface ErrorResponseData {
    message?: string;
    errors?: Record<string, string[]>;
}

export interface AxiosErrorResponse {
    response?: {
        data?: ErrorResponseData;
        status?: number;
    };
    message?: string;
    request?: unknown;
}

export type AppError = ApiError | Error | unknown;
