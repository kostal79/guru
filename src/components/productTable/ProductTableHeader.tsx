import React from "react";
import {
    Stack,
    Typography,
    TextField,
    InputAdornment,
    IconButton,
} from "@mui/material";
import { Search as SearchIcon, } from "@mui/icons-material";
import { ClearIcon } from "../icons";
import { useTheme } from "@mui/material";

interface ProductTableHeaderProps {
    searchValue: string;
    onSearchChange: (value: string) => void;
    onSearch: () => void;
    onClearSearch: () => void;
}

export const ProductTableHeader: React.FC<ProductTableHeaderProps> = ({
    searchValue,
    onSearchChange,
    onSearch,
    onClearSearch,
}) => {
    const theme = useTheme();

    return (
        <Stack
            direction="row"
            justifyContent="flex-start"
            alignItems="center"
            sx={{ padding: 5, mb: 5, backgroundColor: "background.paper" }}
        >
            <Typography component="h1" variant="h1">
                Товары
            </Typography>
            <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                flex={1}
            >
                <TextField
                    size="small"
                    placeholder="Найти..."
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onSearch()}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon />
                                </InputAdornment>
                            ),
                            endAdornment: searchValue && (
                                <InputAdornment position="end">
                                    <IconButton onClick={onClearSearch}>
                                        <ClearIcon
                                            color={theme.palette.text.secondary}
                                        />
                                    </IconButton>
                                </InputAdornment>
                            ),
                        },
                    }}
                    sx={{
                        flex: 1,
                        maxWidth: "64rem",
                        mb: 0,
                        "& .MuiInputBase-root": {
                            backgroundColor: "#F3F3F3",
                        },
                    }}
                />
            </Stack>
        </Stack>
    );
};
