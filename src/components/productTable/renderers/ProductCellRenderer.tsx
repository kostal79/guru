import React from "react";
import { Box, Typography, Avatar } from "@mui/material";
import type { Product } from "../../../types/product.types";

export const ProductCellRenderer: React.FC<{ data: Product }> = ({ data }) => {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                padding: "8px 0",
                height: "100%",
            }}
        >
            <Avatar
                src={data.thumbnail}
                alt={data.title}
                sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "8px",
                    objectFit: "cover",
                }}
                variant="rounded"
            />
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography
                    sx={{
                        color: "#161919",
                        fontSize: "16px",
                        fontWeight: 600,
                        lineHeight: "20px",
                    }}
                >
                    {data.title}
                </Typography>
                <Typography
                    sx={{
                        color: "#B2B3B9",
                        fontSize: "10px",
                        fontWeight: 400,
                        lineHeight: "14px",
                    }}
                >
                    {data.category}
                </Typography>
            </Box>
        </Box>
    );
};
