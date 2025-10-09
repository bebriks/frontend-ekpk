import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import type { IProduct } from '../../types/types';

interface IProducts {
    data: IProduct[];
    currentParams: FetchProductsParams;
    loading: boolean;
    error: string | null;
}

const initialState: IProducts = {
    data: [],
    currentParams: {},
    loading: false,
    error: null,
};

interface FetchProductsParams {
    categoryId?: string | null;
    limit?: number;
    page?: number;
}

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (params: FetchProductsParams = {}) => {
        const { categoryId, limit, page } = params;

        const url = new URL('https://api.aspros.ru/api/products');

        if (categoryId) url.searchParams.set('category', categoryId);
        if (limit) url.searchParams.set('limit', limit.toString());
        if (page) url.searchParams.set('page', page.toString());

        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const { data } = await response.json();
        return { data, params };
    },
);

export const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        clearProducts: (state) => {
            state.data = [];
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.data;
                state.currentParams = action.payload.params || {};
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Something went wrong';
            });
    },
});

export const { clearProducts } = productSlice.actions;

export const selectProducts = (state: RootState) => state.products;

export default productSlice.reducer;
