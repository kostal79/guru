import React from "react";
import { Stack, Typography } from "@mui/material";

export const RatingRenderer: React.FC<{ value: number }> = ({ value }) => {
    const isLowRating = value < 3.5;

    return (
        <Stack direction="row" justifyContent="flex-start" flexWrap={"nowrap"}>
            <Typography
                sx={{
                    color: isLowRating ? "#f44336" : "inherit",
                    fontWeight: isLowRating ? "bold" : "normal",
                }}
            >
                {value?.toFixed(1) || "N/A"}
            </Typography>
            <Typography>/5</Typography>
        </Stack>
    );
};
