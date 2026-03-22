import React from "react";
import { Stack, IconButton } from "@mui/material";
import { MoreHorizOutlined as MoreHorIcon } from "@mui/icons-material";

export const ActionCellRenderer: React.FC = () => {
    return (
        <Stack direction="row" gap={2} alignItems="center">
            <IconButton
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                }}
                sx={{
                    padding: "4px 10px",
                    borderRadius: "23px",
                    fontSize: "32px",
                    backgroundColor: "primary.main",
                    color: "white",
                    height: "24px",
                }}
            >
                +
            </IconButton>
            <IconButton
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                }}
                sx={{
                    color: "text.secondary",
                    borderColor: "text.secondary",
                    border: "1px solid",
                    height: "24px",
                    width: "24px",
                }}
            >
                <MoreHorIcon />
            </IconButton>
        </Stack>
    );
};
