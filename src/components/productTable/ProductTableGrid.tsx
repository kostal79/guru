import React from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry, type ColDef } from "ag-grid-community";
import type { CustomHeaderProps } from "ag-grid-react";
import CustomHeaderTable from "./CustomHeaderTable";
import type { Product, ProductFilters } from "../../types/product.types";

interface ProductTableGridProps {
    gridRef:React.RefObject<AgGridReact | null>;
    products: Product[];
    columnDefs: ColDef<Product>[];
    defaultColDef: ColDef;
    loading: boolean;
    filters: ProductFilters;
    onSort: (
        order: "asc" | "desc" | undefined,
        sortBy: string | undefined,
    ) => void;
}

  ModuleRegistry.registerModules([
    AllCommunityModule
  ]);


export const ProductTableGrid: React.FC<ProductTableGridProps> = ({
    gridRef,
    products,
    columnDefs,
    defaultColDef,
    loading,
    filters,
    onSort,
}) => {
    const components = {
        agColumnHeader: (props: CustomHeaderProps) => (
            <CustomHeaderTable
                {...props}
                onChangeSort={onSort}
                filterParams={filters}
            />
        ),
    };

    return (
        <div
            className="ag-theme-alpine"
            style={{
                flex: 1,
                minHeight: "400px",
                width: "100%",
            }}
        >
            <AgGridReact
                ref={gridRef}
                rowData={products}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                components={components}
                loading={loading}
                pagination={false}
                rowSelection={{
                    mode: "multiRow",
                    headerCheckbox: true,
                    enableClickSelection: false,
                    checkboxes: true,
                    enableSelectionWithoutKeys: true,
                }}
                domLayout="autoHeight"
                rowModelType="clientSide"
                overlayLoadingTemplate={
                    '<div class="ag-overlay-loading-center">Загрузка...</div>'
                }
                overlayNoRowsTemplate={
                    '<div class="ag-overlay-no-rows-center">Нет данных</div>'
                }
                suppressCellFocus={false}
                enableCellTextSelection={true}
                ensureDomOrder={true}
                animateRows={true}
                rowHeight={70}
            />
        </div>
    );
};
