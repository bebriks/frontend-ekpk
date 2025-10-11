import {
    createAsyncThunk,
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';
import type { RootState } from '@service/store';
import type { IProduct, IProductsMeta } from 'src/types/types';

interface IProducts {
    data: IProduct[];
    meta: IProductsMeta | null;
    currentParams: FetchProductsParams;
    loading: boolean;
    error: string | null;
}

const getInitialParams = (): FetchProductsParams => {
    if (typeof window === 'undefined') {
        return { page: 1 };
    }

    try {
        const stored = sessionStorage.getItem('products_currentParams');
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.error('Failed to parse stored params:', error);
    }

    return { page: 1 };
};

const saveParamsToStorage = (params: FetchProductsParams) => {
    if (typeof window !== 'undefined') {
        try {
            sessionStorage.setItem(
                'products_currentParams',
                JSON.stringify(params),
            );
        } catch (error) {
            console.error('Failed to save params to storage:', error);
        }
    }
};

const initialState: IProducts = {
    data: [],
    meta: null,
    currentParams: getInitialParams(),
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
    async (
        params: FetchProductsParams = {
            page: 1,
        },
    ) => {
        const { categoryId, limit, page } = params;
        const url = new URL('https://api.aspros.ru/api/products');

        if (categoryId) url.searchParams.set('category', categoryId);
        if (limit) url.searchParams.set('limit', limit.toString());
        if (page) url.searchParams.set('page', page.toString());

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch products');
        const { data, meta } = await response.json();
        return { data, params, meta };
    },
);

export const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        clearProducts: (state) => {
            state.data = [];
            state.currentParams = { page: 1 };
            saveParamsToStorage({ page: 1 });
        },
        setParams: (state, action: PayloadAction<FetchProductsParams>) => {
            state.currentParams = { ...state.currentParams, ...action.payload };
            saveParamsToStorage(state.currentParams);
        },
        clearParams: (state) => {
            state.currentParams = { page: 1 };
            saveParamsToStorage({ page: 1 });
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
                state.meta = action.payload.meta;
                saveParamsToStorage(state.currentParams);
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Something went wrong';
            });
    },
});

export const { clearProducts, setParams, clearParams } = productSlice.actions;

export const selectProducts = (state: RootState) => state.products;

export default productSlice.reducer;
