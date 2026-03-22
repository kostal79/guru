import React from "react";
import { Box } from "@mui/material";

export const StockIndicatorRenderer: React.FC<{ value: number }> = ({
    value,
}) => {
    const stock = value || 0;

    const getBarColors = () => {
        if (stock < 33) {
            return ["text.secondary", "text.secondary", "text.primary"];
        } else if (stock < 66) {
            return ["text.secondary", "text.primary", "text.primary"];
        } else {
            return ["text.primary", "text.primary", "text.primary"];
        }
    };

    const colors = getBarColors();

    return (
        <Box
            sx={{
                display: "flex",
                gap: "4px",
                alignItems: "center",
                height: "100%",
            }}
        >
            {[0, 1, 2].map((index) => (
                <Box
                    key={index}
                    sx={{
                        width: "4px",
                        height: "20px",
                        borderRadius: "2px",
                        bgcolor: colors[index],
                    }}
                />
            ))}
        </Box>
    );
};
