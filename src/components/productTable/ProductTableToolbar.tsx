import React from "react";
import { Stack, Button, Typography } from "@mui/material";
import {
    Refresh as RefreshIcon,
    AddCircleOutlineOutlined as AddIcon,
} from "@mui/icons-material";

interface ProductTableToolbarProps {
    onRefresh: () => void;
    onAdd: () => void;
}

export const ProductTableToolbar: React.FC<ProductTableToolbarProps> = ({
    onRefresh,
    onAdd,
}) => {
    return (
        <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ backgroundColor: "background.paper", p: 5 }}
        >
            <Typography component="h3" variant="h3">
                Все позиции
            </Typography>
            <Stack
                direction="row"
                justifyContent="flex-end"
                alignItems="center"
                sx={{
                    display: "flex",
                    gap: 2,
                    flexWrap: "wrap",
                }}
            >
                <Button
                    variant="outlined"
                    onClick={onRefresh}
                    sx={{
                        color: "text.secondary",
                        borderColor: "text.secondary",
                        minHeight: "40px",
                    }}
                >
                    <RefreshIcon />
                </Button>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={onAdd}
                >
                    Добавить
                </Button>
            </Stack>
        </Stack>
    );
};
