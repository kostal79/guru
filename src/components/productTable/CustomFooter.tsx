import { Box, Button, Stack, Typography } from "@mui/material";
import {
    ChevronLeft as ChevronLeftIcon,
    ChevronRight as ChevronRightIcon,
} from "@mui/icons-material";

interface CustomFooterProps {
    total: number;
    currentPage: number;
    pageSize: number;
    onPageChange: (page: number) => void;
}

const CustomFooter: React.FC<CustomFooterProps> = ({
    total,
    currentPage,
    pageSize,
    onPageChange,
}) => {
    const totalPages = Math.ceil(total / pageSize);
    const startItem = (currentPage - 1) * pageSize + 1;
    const endItem = Math.min(currentPage * pageSize, total);

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 24px",
                backgroundColor: "background.paper",
                borderTop: "1px solid",
                borderColor: "divider",
                flexWrap: "wrap",
                gap: 2,
            }}
        >
            <Typography variant="body2" sx={{ fontSize: "16px" }}>
                {total > 0 ? (
                    <>
                        <Box component="span" sx={{ color: "text.secondary" }}>
                            Показано{" "}
                        </Box>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            {startItem}
                        </Box>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            -
                        </Box>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            {endItem}
                        </Box>
                        <Box component="span" sx={{ color: "text.secondary" }}>
                            {" "}
                            из{" "}
                        </Box>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            {total}
                        </Box>
                    </>
                ) : (
                    <>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            0
                        </Box>
                        <Box component="span" sx={{ color: "text.secondary" }}>
                            {" "}
                            из{" "}
                        </Box>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            0
                        </Box>
                    </>
                )}
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center">
                <Button
                    size="small"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    sx={{ minWidth: "auto", padding: "4px 8px", width: "30px" }}
                >
                    <ChevronLeftIcon fontSize="small" />
                </Button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                        pageNum = i + 1;
                    } else if (currentPage <= 3) {
                        pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                    } else {
                        pageNum = currentPage - 2 + i;
                    }

                    return (
                        <Button
                            key={pageNum}
                            size="small"
                            variant={
                                currentPage === pageNum
                                    ? "contained"
                                    : "outlined"
                            }
                            onClick={() => onPageChange(pageNum)}
                            sx={{
                                minWidth: "32px",
                                padding: "4px 8px",
                                ...(currentPage === pageNum
                                    ? {
                                          backgroundColor: "#797FEA",
                                          "&:hover": {
                                              backgroundColor: "#2C4272",
                                          },
                                      }
                                    : {
                                          borderColor: "#E2E2E2",
                                          color: "#C4C4C4",
                                      }),
                            }}
                        >
                            {pageNum}
                        </Button>
                    );
                })}

                <Button
                    size="small"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    sx={{ minWidth: "auto", padding: "4px 8px" }}
                >
                    <ChevronRightIcon fontSize="small" />
                </Button>
            </Stack>
        </Box>
    );
};
export default CustomFooter;
