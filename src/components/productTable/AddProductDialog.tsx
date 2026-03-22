import React, { useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Alert,
    CircularProgress,
} from "@mui/material";
import type { AddProductRequest } from "../../types/product.types";
import { isApiError } from "../../utils/errorHandler";

interface AddProductDialogProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (product: AddProductRequest) => Promise<void>;
}

export const AddProductDialog: React.FC<AddProductDialogProps> = ({
    open,
    onClose,
    onSubmit,
}) => {
    const [formData, setFormData] = useState<AddProductRequest>({
        title: "",
        price: 0,
        brand: "",
        sku: "",
    });
    const [errors, setErrors] = useState<
        Partial<Record<keyof AddProductRequest, string>>
    >({});
    const [submitting, setSubmitting] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof AddProductRequest, string>> = {};

        if (!formData.title.trim()) {
            newErrors.title = "Введите наименование товара";
        }

        if (!formData.price || formData.price <= 0) {
            newErrors.price = "Цена должна быть положительным числом";
        }

        if (!formData.brand.trim()) {
            newErrors.brand = "Введите вендора";
        }

        if (!formData.sku.trim()) {
            newErrors.sku = "Введите артикул";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;

        setSubmitting(true);
        setApiError(null);

        try {
            await onSubmit(formData);
            handleClose();
        } catch (error) {
            if (isApiError(error)) {
                setApiError(error.message);
            } else if (error instanceof Error) {
                setApiError(error.message);
            } else {
                setApiError("Ошибка при добавлении товара");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleClose = () => {
        setFormData({ title: "", price: 0, brand: "", sku: "" });
        setErrors({});
        setApiError(null);
        onClose();
    };

    const handleChange =
        (field: keyof AddProductRequest) =>
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const value =
                field === "price" ? parseFloat(e.target.value) : e.target.value;
            setFormData((prev) => ({ ...prev, [field]: value }));
            if (errors[field]) {
                setErrors((prev) => ({ ...prev, [field]: undefined }));
            }
        };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle>Добавление товара</DialogTitle>
            <DialogContent>
                {apiError && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {apiError}
                    </Alert>
                )}

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        mt: 1,
                    }}
                >
                    <TextField
                        label="Наименование"
                        value={formData.title}
                        onChange={handleChange("title")}
                        error={!!errors.title}
                        helperText={errors.title}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Цена"
                        type="number"
                        value={formData.price || ""}
                        onChange={handleChange("price")}
                        error={!!errors.price}
                        helperText={errors.price}
                        fullWidth
                        required
                        slotProps={{
                            input: {
                                startAdornment: <span>₽</span>,
                            },
                        }}
                    />

                    <TextField
                        label="Вендор"
                        value={formData.brand}
                        onChange={handleChange("brand")}
                        error={!!errors.brand}
                        helperText={errors.brand}
                        fullWidth
                        required
                    />

                    <TextField
                        label="Артикул"
                        value={formData.sku}
                        onChange={handleChange("sku")}
                        error={!!errors.sku}
                        helperText={errors.sku}
                        fullWidth
                        required
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} disabled={submitting}>
                    Отмена
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={submitting}
                >
                    {submitting ? <CircularProgress size={24} /> : "Добавить"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};
