import axios, { type AxiosResponse } from "axios";
import type {
    Product,
    ProductsResponse,
    AddProductRequest,
    AddProductResponse,
    ProductFilters,
} from "../types/product.types";
import { handleApiError } from "../utils/errorHandler";

const API_BASE_URL = "https://dummyjson.com/products";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const productService = {
    getProducts: async (
        filters: ProductFilters = {},
    ): Promise<ProductsResponse> => {
        try {
            const { search, sortBy, order, limit = 30, skip = 0 } = filters;

            let url = "";
            const params = new URLSearchParams();

            if (search) {
                url = "/search";
                params.append("q", search);
            }

            params.append("limit", limit.toString());
            params.append("skip", skip.toString());

            if (sortBy && order) {
                params.append("sortBy", sortBy);
                params.append("order", order);
            }

            const queryString = params.toString();
            const finalUrl = queryString ? `${url}?${queryString}` : url;

            const response: AxiosResponse<ProductsResponse> =
                await api.get(finalUrl);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    getProductById: async (id: number): Promise<Product> => {
        try {
            const response: AxiosResponse<Product> = await api.get(`/${id}`);
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },

    addProduct: async (
        product: AddProductRequest,
    ): Promise<AddProductResponse> => {
        try {
            const response: AxiosResponse<AddProductResponse> = await api.post(
                "/add",
                product,
            );
            return response.data;
        } catch (error) {
            throw handleApiError(error);
        }
    },
};
