import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Alert,
    Paper,
    Typography,
    CircularProgress,
    Link,
    Container,
    Stack,
    FormControl,
    FormLabel,
    InputAdornment,
    IconButton,
    useTheme,
} from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import { authService } from "../../services/auth";
import type { LoginFormData, ValidationErrors } from "../../types/auth.types";
import type { ApiError } from "../../types/error.types";
import { validateLoginForm } from "../../utils/validation";
import { AuthIcon, ClearIcon, LockIcon, PersonIcon } from "../icons";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const isApiError = (error: unknown): error is ApiError => {
    return (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof (error as ApiError).message === "string"
    );
};

const LoginForm: React.FC = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const usernameRef = useRef<HTMLInputElement>(null);
    const theme = useTheme();

    const [formData, setFormData] = useState<LoginFormData>({
        username: "",
        password: "",
        rememberMe: false,
    });

    const [errors, setErrors] = useState<ValidationErrors>({});
    const [apiError, setApiError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [isVisible, setIsVisible] = useState<boolean>(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, checked, type } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));

        if (errors[name as keyof ValidationErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
        if (apiError) {
            setApiError(null);
        }
    };

    const onClearLogin = () => {
        setFormData((prev) => ({ ...prev, username: "" }));
        usernameRef.current?.focus();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationErrors = validateLoginForm(
            formData.username,
            formData.password,
        );
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setApiError(null);

        try {
            const response = await authService.login({
                username: formData.username,
                password: formData.password,
            });

            const userData = {
                id: response.id,
                username: response.username,
                email: response.email,
                firstName: response.firstName,
                lastName: response.lastName,
                gender: response.gender,
                image: response.image,
            };

            login(
                response.accessToken,
                response.refreshToken,
                userData,
                formData.rememberMe,
            );
            navigate("/table");
        } catch (error: unknown) {
            if (isApiError(error)) {
                setApiError(error.message);
            } else if (error instanceof Error) {
                setApiError(error.message);
            } else {
                setApiError("Произошла ошибка при входе. Попробуйте позже.");
            }
        } finally {
            setLoading(false);
        }
    };

    const onToggleVisible = () => {
        setIsVisible((prev) => !prev);
    };

    return (
        <Container component="main" maxWidth="xs">
            <Box
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <Paper
                    elevation={3}
                    sx={{
                        padding: 6,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 4,
                    }}
                >
                    <AuthIcon />
                    <Stack
                        direction="column"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Typography
                            component="h1"
                            variant="h1"
                            sx={{
                                whiteSpace: "nowrap",
                                lineHeight: "1.1",
                                mb: 1,
                            }}
                        >
                            Добро пожаловать!
                        </Typography>
                        <Typography
                            color="text.secondary"
                            sx={{
                                fontSize: "18px",
                                lineHeight: "1.5",
                                fontWeight: "500",
                            }}
                        >
                            Пожалуйста, авторизируйтесь
                        </Typography>
                    </Stack>

                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{ width: "100%" }}
                    >
                        <FormControl
                            fullWidth
                            error={!!errors.username}
                            sx={{ mb: 0.75 }}
                        >
                            <FormLabel sx={{ mb: 1 }}>Логин</FormLabel>
                            <TextField
                                inputRef={usernameRef}
                                margin="none"
                                required
                                fullWidth
                                id="username"
                                name="username"
                                autoComplete="username"
                                autoFocus
                                value={formData.username}
                                onChange={handleChange}
                                error={!!errors.username}
                                helperText={errors.username}
                                disabled={loading}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonIcon color={theme.palette.text.secondary}/>
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={onClearLogin}
                                                >
                                                    <ClearIcon color={theme.palette.text.secondary}/>
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        </FormControl>
                        <FormControl fullWidth error={!!errors.username}>
                            <FormLabel>Пароль</FormLabel>
                            <TextField
                                margin="none"
                                required
                                fullWidth
                                name="password"
                                type={isVisible ? "text" : "password"}
                                id="password"
                                value={formData.password}
                                onChange={handleChange}
                                error={!!errors.password}
                                helperText={errors.password}
                                disabled={loading}
                                slotProps={{
                                    input: {
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <LockIcon color={theme.palette.text.secondary} />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={onToggleVisible}
                                                >
                                                    {isVisible ? <VisibilityIcon sx={{color: "text.secondary"}} /> : <VisibilityOffIcon sx={{color: "text.secondary"}}/>}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        </FormControl>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    name="rememberMe"
                                    checked={formData.rememberMe}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            }
                            label="Запомнить меня"
                            sx={{ mt: 1, mb: 2, color: "text.secondary" }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            sx={{ mt: 2, mb: 2 }}
                        >
                            {loading ? <CircularProgress size={24} /> : "Войти"}
                        </Button>

                        <Box sx={{ textAlign: "center" }}>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                fontSize={16}
                            >
                                Нет аккаунта?{" "}
                                <Link
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                    sx={{ cursor: "pointer" }}
                                >
                                    Создать
                                </Link>
                            </Typography>
                        </Box>
                    </Box>
                    {apiError && (
                        <Alert severity="error" sx={{ width: "100%", mb: 2 }}>
                            {apiError}
                        </Alert>
                    )}
                </Paper>
            </Box>
        </Container>
    );
};

export default LoginForm;
