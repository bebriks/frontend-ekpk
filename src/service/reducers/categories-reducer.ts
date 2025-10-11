import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { RootState } from '@service/store';
import type { ICategory } from 'src/types/types';

interface ICategories {
    data: ICategory[];
    currentCategoryId: string | null;
    currentCategoriesById: ICategory | null;
    loading: boolean;
    error: string | null;
}

const initialState: ICategories = {
    data: [],
    currentCategoryId: null,
    currentCategoriesById: null,
    loading: false,
    error: null,
};

export const fetchCategories = createAsyncThunk(
    'categories/fetchCategories',
    async () => {
        const response = await fetch('https://api.aspros.ru/api/categories');
        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }
        const data = await response.json();
        return data.data;
    },
);

    export const fetchChildCategories = async (categoryUuid: string): Promise<ICategory[]> => {
        try {
            const response = await fetch(`https://api.aspros.ru/api/categories/${categoryUuid}`);
            if (!response.ok) throw new Error('Failed to fetch child categories');
            const data = await response.json();
            return data.data.children || [];
        } catch (error) {
            console.error('Failed to fetch child categories:', error);
            return [];
        }
    };

export const fetchCategoryById = createAsyncThunk(
    'categories/fetchCategoryById',
    async (categoryUuid: string) => {
        const response = await fetch(
            `https://api.aspros.ru/api/categories/${categoryUuid}`,
        );
        if (!response.ok) {
            throw new Error('Failed to fetch child categories by id');
        }
        const data = await response.json();
        return data.data;
    },
);

export const categoriesSlice = createSlice({
    name: 'categories',
    initialState,
    reducers: {
        setCurrentCategory: (state, id) => {
            state.currentCategoryId = id.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(fetchCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed';
            })
            .addCase(fetchCategoryById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCategoryById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentCategoriesById = action.payload;
            })
            .addCase(fetchCategoryById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed';
            });
    },
});

export const { setCurrentCategory } = categoriesSlice.actions;

export const selectCategories = (state: RootState) => state.categories;

export default categoriesSlice.reducer;
