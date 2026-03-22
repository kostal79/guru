import { useCallback, useEffect, useState } from "react";
import { handleApiError } from "../utils/errorHandler";
import { productService } from "../services/product";
import type { AddProductRequest, Product, ProductFilters } from "../types/product.types";

export const useProducts = (filters: ProductFilters) => {
    const [products, setProducts] = useState<Product[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await productService.getProducts(filters);

            setProducts(response.products);
            setTotal(response.total);
        } catch (e) {
            const apiError = handleApiError(e);
            setError(apiError.message);
        } finally {
            setLoading(false);
        }
    }, [filters]);

    const addProduct = useCallback(async (productData: AddProductRequest) => {
        setLoading(true);
        setError(null);

        try {
            const newProduct = await productService.addProduct(productData);

            setProducts((prev) => [newProduct, ...prev]);
            setTotal((prev) => prev + 1);

            return newProduct;
        } catch (err) {
            const apiError = handleApiError(err);
            setError(apiError.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    return {
        products,
        total,
        loading,
        error,
        refresh: fetchProducts,
        addProduct
    };
};
