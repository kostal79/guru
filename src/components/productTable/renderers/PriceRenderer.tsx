import React from "react";

export const PriceRenderer: React.FC<{ value: number }> = ({ value }) => {
    if (!value && value !== 0) return <span>—</span>;

    const [integerPart, decimalPart] = value.toFixed(2).split(".");

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (
        <span>
            {formattedInteger}
            {decimalPart && (
                <span style={{ color: "#9C9C9C" }}>.{decimalPart}</span>
            )}
        </span>
    );
};
