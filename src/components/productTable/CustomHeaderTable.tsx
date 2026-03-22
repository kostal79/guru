import { type CustomHeaderProps } from "ag-grid-react";
import type { ProductFilters } from "../../types/product.types";

interface Props extends CustomHeaderProps {
    onChangeSort: (
        value: "asc" | "desc" | undefined,
        colId: string | undefined,
    ) => void;
    sortBy?: string;
    ascending?: boolean;
    filterParams?: ProductFilters;
}

const CustomHeaderTable = (props: Props) => {
    const onSortRequested = (order: "asc" | "desc" | undefined) => {
        const currentOrder = props.ascending ? "asc" : "desc";
        if (
            order === currentOrder &&
            props.sortBy === props.column.getColId()
        ) {
            props.onChangeSort(undefined, undefined);
        } else {
            props.onChangeSort(order, props.column.getColId());
        }
    };

    const isActive = (order: "asc" | "desc") => {
        if (props.sortBy === props.column.getColId() && order) {
            if (order === "asc" && props.ascending) return "active";
            if (order === "desc" && !props.ascending) return "active";
            return "inactive";
        }
        return "inactive";
    };

    let sort = null;
    if (props.enableSorting) {
        sort = (
            <div
                style={{
                    display: "flex",
                    minWidth: "35px",
                    flexShrink: "0",
                    right: 0,
                    background: "transparent",
                    paddingLeft: "2px",
                }}
            >
                <div
                    onClick={() => onSortRequested("desc")}
                    onTouchEnd={() => onSortRequested("desc")}
                    className={`customSortDownLabel ${isActive("desc")}`}
                >
                    <span
                        className="ag-icon ag-icon-desc"
                        unselectable="on"
                        role="presentation"
                    ></span>
                </div>
                <div
                    onClick={() => onSortRequested("asc")}
                    onTouchEnd={() => onSortRequested("asc")}
                    className={`customSortUpLabel ${isActive("asc")}`}
                >
                    <span
                        className="ag-icon ag-icon-asc"
                        unselectable="on"
                        role="presentation"
                    ></span>
                </div>
            </div>
        );
    }

    const getWordsQuantity = (displayName: string) => {
        return displayName.split(" ").length > 1 ? 2 : 1;
    };

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                position: "relative",
                whiteSpace: "nowrap",
                overflow: "hidden",
                width: "100%",
                justifyContent: props.column.getColId() === "title" ? "flex-start" : "center"
            }}
        >
            <div
                className="custom-header-table__text"
                style={{
                    WebkitLineClamp: getWordsQuantity(props.displayName),
                }}
            >
                {props.displayName}
            </div>
            {sort}
        </div>
    );
};

export default CustomHeaderTable;
