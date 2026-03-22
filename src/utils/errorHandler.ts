import { AxiosError } from "axios";
import type {
    ApiError,
} from "../types/error.types";

export const isAxiosError = (error: unknown): error is AxiosError => {
    return (error as AxiosError).isAxiosError === true;
};

export const isError = (error: unknown): error is Error => {
    return error instanceof Error;
};

export const isApiError = (error: unknown): error is ApiError => {
    return (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof (error as ApiError).message === "string"
    );
};

const hasMessage = (data: unknown): data is { message: string } => {
    return (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof (data as { message: unknown }).message === "string"
    );
};

const hasErrors = (
    data: unknown,
): data is { errors: Record<string, string[]> } => {
    return (
        typeof data === "object" &&
        data !== null &&
        "errors" in data &&
        typeof (data as { errors: unknown }).errors === "object" &&
        (data as { errors: unknown }).errors !== null
    );
};

const hasField = (data: unknown): data is { field: string } => {
    return (
        typeof data === "object" &&
        data !== null &&
        "field" in data &&
        typeof (data as { field: unknown }).field === "string"
    );
};

const extractErrorData = (error: AxiosError): Partial<ApiError> => {
    const result: Partial<ApiError> = {};
    const data = error.response?.data;

    if (hasMessage(data)) {
        result.message = data.message;
    }

    if (hasErrors(data)) {
        result.errors = data.errors;
    }

    if (hasField(data)) {
        result.field = data.field;
    }

    return result;
};

export const handleApiError = (error: unknown): ApiError => {
    if (isAxiosError(error)) {
        const status = error.response?.status;
        const { message, errors, field } = extractErrorData(error);

        return {
            message: message || error.message || "Ошибка сервера",
            ...(status !== undefined && { status }),
            ...(errors && { errors }),
            ...(field && { field }),
        };
    }

    if (error instanceof Error) {
        return {
            message: error.message,
        };
    }

    return {
        message: "Произошла неизвестная ошибка",
    };
};
