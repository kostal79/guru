import { useState } from "react";

export const useProductTableSnackbar = () => {
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success" as "success" | "error",
    });

    const showSuccess = (message: string) => {
        setSnackbar({
            open: true,
            message,
            severity: "success",
        });
    };

    const showError = (message: string) => {
        setSnackbar({
            open: true,
            message,
            severity: "error",
        });
    };

    const closeSnackbar = () => {
        setSnackbar((prev) => ({ ...prev, open: false }));
    };

    return {
        snackbar,
        showSuccess,
        showError,
        closeSnackbar,
    };
};
