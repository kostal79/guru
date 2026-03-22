import type { ValidationErrors } from "../types/auth.types";

export const validateLoginForm = (
    username: string,
    password: string,
): ValidationErrors => {
    const errors: ValidationErrors = {};

    if (!username.trim()) {
        errors.username = "Введите имя пользователя";
    }

    if (!password.trim()) {
        errors.password = "Введите пароль";
    } else if (password.length < 6) {
        errors.password = "Пароль должен содержать минимум 6 символов";
    }

    return errors;
};
