import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import type { ProductFilters } from "../../../types/product.types";

const defaultFilter: ProductFilters = {
    limit: 20,
    skip: 0,
};

export const useProductTableFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const getInitialFilters = (): ProductFilters => {
        const params = Object.fromEntries(searchParams.entries());

        return {
            ...defaultFilter,
            search: params.q || undefined,
            sortBy: params.sortBy || undefined,
            order: params.order as "asc" | "desc" | undefined,
            skip: params.skip ? Number(params.skip) : 0,
            limit: params.limit ? Number(params.limit) : 30,
        };
    };

    const [filters, setFilters] = useState<ProductFilters>(getInitialFilters);
    const [searchValue, setSearchValue] = useState(filters.search || "");

    useEffect(() => {
        const params: Record<string, string> = {};

        if (filters.search) params.q = filters.search;
        if (filters.sortBy) params.sortBy = filters.sortBy;
        if (filters.order) params.order = filters.order;
        if (filters.skip) params.skip = String(filters.skip);
        if (filters.limit) params.limit = String(filters.limit);

        setSearchParams(params);
    }, [filters, setSearchParams]);

    const handleSort = (
        order: "asc" | "desc" | undefined,
        sortBy: string | undefined,
    ) => {
        setFilters((prev) => ({
            ...prev,
            sortBy,
            order,
            skip: 0,
        }));
    };

    const handlePageChange = (page: number, currentLimit: number) => {
        const newSkip = (page - 1) * currentLimit;
        setFilters((prev) => ({
            ...prev,
            skip: newSkip,
        }));
        return newSkip;
    };

    const handleSearch = () => {
        setFilters((prev) => ({
            ...prev,
            search: searchValue,
            skip: 0,
        }));
    };

    const handleClearFilters = () => {
        setFilters(defaultFilter);
        setSearchValue("");
    };

    const currentPage =
        Math.floor((filters.skip || 0) / (filters.limit || 20)) + 1;

    return {
        filters,
        setFilters,
        searchValue,
        setSearchValue,
        currentPage,
        handleSort,
        handlePageChange,
        handleSearch,
        handleClearFilters,
        defaultFilter,
    };
};
