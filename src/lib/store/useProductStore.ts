import { create } from "zustand";

interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    rating: number;
    thumbnail: string;
}

interface ProductStore {
    products: Product[];
    total: number;
    loading: boolean;
    fetchProducts: (limit: number, skip: number) => Promise<void>;
    searchProducts: (query: string) => Promise<void>;
    filterByCategory: (category: string) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
    products: [],
    total: 0,
    loading: false,

    fetchProducts: async (limit, skip) => {
        set({ loading: true });

        const res = await fetch(
            `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        );
        const data = await res.json();

        set({
            products: data.products,
            total: data.total,
            loading: false,
        });
    },

    searchProducts: async (query) => {
        set({ loading: true });

        const res = await fetch(
            `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();

        set({
            products: data.products,
            total: data.total,
            loading: false,
        });
    },

    filterByCategory: async (category) => {
        set({ loading: true });

        const res = await fetch(
            `https://dummyjson.com/products/category/${category}`
        );
        const data = await res.json();

        set({
            products: data.products,
            total: data.total,
            loading: false,
        });
    },
}));