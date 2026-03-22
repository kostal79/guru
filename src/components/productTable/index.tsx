import React, { useRef, useMemo, useEffect, useCallback, useState } from "react";
import { Box, Alert, Button, Snackbar } from "@mui/material";
import { useProducts } from "../../hooks/useProducts";
import type { AddProductRequest, Product } from "../../types/product.types";
import type { ColDef, ValueFormatterParams } from "ag-grid-community";
import { isApiError } from "../../utils/errorHandler";
import { gridThemeStyles } from "./ProductTable.styles";
import { useProductTableFilters, useProductTableSnackbar } from "./hooks";
import { ProductTableHeader } from "./ProductTableHeader";
import { ProductTableToolbar } from "./ProductTableToolbar";
import { ProductTableGrid } from "./ProductTableGrid";
import CustomFooter from "./CustomFooter";
import {
    ProductCellRenderer,
    RatingRenderer,
    PriceRenderer,
    StockIndicatorRenderer,
    ActionCellRenderer,
} from "./renderers";
import type { AgGridReact } from "ag-grid-react";
import { AddProductDialog } from "./AddProductDialog";

export const ProductTable: React.FC = () => {
    const gridRef = useRef<AgGridReact>(null);
    const [addDialogOpen, setAddDialogOpen] = useState(false)
    
    const {
        filters,
        searchValue,
        setSearchValue,
        currentPage,
        handleSort,
        handlePageChange,
        handleSearch,
        // handleClearFilters,
        // defaultFilter,
        setFilters
    } = useProductTableFilters();
    
    const { snackbar, showSuccess, showError, closeSnackbar } = useProductTableSnackbar();
    
    const { products, total, loading, error, refresh, addProduct } = useProducts(filters);

    const handleRefresh = useCallback(async () => {
        await refresh();
        showSuccess("Данные обновлены");
    }, [refresh, showSuccess]);

    const handleAddProduct = async (productData: AddProductRequest) => {
        try {
            await addProduct(productData);
            showSuccess("Товар успешно добавлен");
        } catch (error) {
            let errorMessage = "Ошибка при добавлении товара";
            if (isApiError(error)) errorMessage = error.message;
            else if (error instanceof Error) errorMessage = error.message;
            showError(errorMessage);
        }
    };

    const handleClearSearch = useCallback(() => {
        setSearchValue("");
        setFilters((prev) => {
            const newFilters = { ...prev };
            delete newFilters.search;
            return { ...newFilters, skip: 0 };
        });
    }, [setFilters, setSearchValue]);

    const columnDefs: ColDef<Product>[] = useMemo(
        () => [
            {
                colId: "title",
                field: "title",
                headerName: "Наименование",
                flex: 1,
                minWidth: 400,
                cellRenderer: ProductCellRenderer,
                cellStyle: { display: "flex", justifyContent: "flex-start" } as ColDef["cellStyle"],
            },
            {
                colId: "brand",
                field: "brand",
                headerName: "Вендор",
                flex: 1,
                cellStyle: { fontWeight: "600" },
            },
            {
                colId: "sku",
                field: "sku",
                headerName: "Артикул",
                flex: 1,
            },
            {
                colId: "rating",
                field: "rating",
                headerName: "Оценка",
                flex: 1,
                cellRenderer: RatingRenderer,
            },
            {
                colId: "price",
                field: "price",
                headerName: "Цена ₽",
                flex: 1,
                cellRenderer: PriceRenderer,
                valueFormatter: (p: ValueFormatterParams<Product>) =>
                    `${p.value?.toFixed(2)}`,
            },
            {
                colId: "stock",
                field: "stock",
                headerName: "Количество",
                flex: 1,
                cellRenderer: StockIndicatorRenderer,
            },
            {
                colId: "actions",
                headerName: "",
                flex: 1,
                cellRenderer: ActionCellRenderer,
                sortable: false,
                suppressNavigable: true,
            },
        ],
        [],
    );

    useEffect(() => {
        if (!gridRef.current?.api) return;

        const updatedColDefs = columnDefs.map((colDef) => ({
            ...colDef,
            headerComponentParams: {
                ...colDef.headerComponentParams,
                sortBy: filters.sortBy,
                ascending: filters.order === "asc",
            },
        }));

        gridRef.current.api.setGridOption("columnDefs", updatedColDefs);
    }, [filters.sortBy, filters.order, columnDefs]);

    const defaultColDef = useMemo(
        () => ({
            sortable: true,
            resizable: true,
            cellStyle: { display: "flex", justifyContent: "center" },
        }),
        [],
    );

    const onPageChange = useCallback((page: number) => {
        handlePageChange(page, filters.limit || 30);
        if (gridRef?.current?.api) {
            gridRef.current.api.ensureIndexVisible(0, "top");
        }
    }, [handlePageChange, filters.limit]);

    if (error) {
        return (
            <Box sx={{ p: 3 }}>
                <Alert
                    severity="error"
                    action={
                        <Button color="inherit" size="small" onClick={handleRefresh}>
                            Повторить
                        </Button>
                    }
                >
                    {error}
                </Alert>
            </Box>
        );
    }

    return (
        <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <style>{gridThemeStyles}</style>

            <ProductTableHeader
                searchValue={searchValue}
                onSearchChange={setSearchValue}
                onSearch={handleSearch}
                onClearSearch={handleClearSearch}
            />

            <ProductTableToolbar
                onRefresh={handleRefresh}
                onAdd={() => setAddDialogOpen(true)}
            />

            <Box
                sx={{
                    px: 5,
                    backgroundColor: "background.paper",
                    paddingBottom: 5,
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <ProductTableGrid
                    gridRef={gridRef}
                    products={products}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    loading={loading}
                    filters={filters}
                    onSort={handleSort}
                />

                <CustomFooter
                    total={total}
                    currentPage={currentPage}
                    pageSize={filters.limit || 30}
                    onPageChange={onPageChange}
                />
            </Box>

            <AddProductDialog
                open={addDialogOpen}
                onClose={() => setAddDialogOpen(false)}
                onSubmit={handleAddProduct}
            />

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={closeSnackbar}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
            </Snackbar>
        </Box>
    );
};