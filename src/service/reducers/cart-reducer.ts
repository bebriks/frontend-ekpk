import {
    createAsyncThunk,
    createSlice,
    type PayloadAction,
} from '@reduxjs/toolkit';
import type { ICartItem } from '../../types/types';
import type { RootState } from '../store';

export interface ICartState {
    items: ICartItem[];
    totalQuantity: number;
    totalPrice: number;
    loading: boolean;
    error: string | null;
}

const initialState: ICartState = {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
    loading: false,
    error: null,
};

const CART_STORAGE_KEY = 'aspros_cart';

export const saveCartToStorage = createAsyncThunk(
    'cart/saveToStorage',
    async (cartItems: ICartItem[]) => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
        } catch (error) {
            console.error('Failed to save cart to localStorage:', error);
            throw error;
        }
    },
);

export const loadCartFromStorage = createAsyncThunk(
    'cart/loadFromStorage',
    async (_, { rejectWithValue }) => {
        try {
            const storedCart = localStorage.getItem(CART_STORAGE_KEY);
            if (storedCart) {
                return JSON.parse(storedCart) as ICartItem[];
            }
            return [];
        } catch (error) {
            console.error('Failed to load cart from localStorage:', error);
            return rejectWithValue('Failed to load cart from storage');
        }
    },
);

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (
            state,
            action: PayloadAction<{
                product: ICartItem['product'];
                quantity?: number;
            }>,
        ) => {
            const { product, quantity = 1 } = action.payload;
            const existingItem = state.items.find(
                (item) => item.productUuid === product.uuid,
            );

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                state.items.push({
                    productUuid: product.uuid,
                    quantity,
                    product,
                });
            }
            cartSlice.caseReducers.calculateTotals(state);
        },

        removeFromCart: (state, action: PayloadAction<string>) => {
            const productUuid = action.payload;
            state.items = state.items.filter(
                (item) => item.productUuid !== productUuid,
            );
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
            cartSlice.caseReducers.calculateTotals(state);
        },

        updateQuantity: (
            state,
            action: PayloadAction<{
                productUuid: string;
                quantity: number;
            }>,
        ) => {
            const { productUuid, quantity } = action.payload;
            const existingItem = state.items.find(
                (item) => item.productUuid === productUuid,
            );

            if (existingItem) {
                if (quantity <= 0) {
                    state.items = state.items.filter(
                        (item) => item.productUuid !== productUuid,
                    );
                } else {
                    existingItem.quantity = quantity;
                }
            }
            cartSlice.caseReducers.calculateTotals(state);
        },

        incrementQuantity: (state, action: PayloadAction<string>) => {
            const productUuid = action.payload;
            const existingItem = state.items.find(
                (item) => item.productUuid === productUuid,
            );

            if (existingItem) {
                existingItem.quantity += 1;
                cartSlice.caseReducers.calculateTotals(state);
            }
        },

        decrementQuantity: (state, action: PayloadAction<string>) => {
            const productUuid = action.payload;
            const existingItem = state.items.find(
                (item) => item.productUuid === productUuid,
            );

            if (existingItem) {
                if (existingItem.quantity > 1) {
                    existingItem.quantity -= 1;
                } else {
                    state.items = state.items.filter(
                        (item) => item.productUuid !== productUuid,
                    );
                }
                localStorage.setItem(
                    CART_STORAGE_KEY,
                    JSON.stringify(state.items),
                );
                cartSlice.caseReducers.calculateTotals(state);
            }
        },

        clearCart: (state) => {
            state.items = [];
            state.totalQuantity = 0;
            state.totalPrice = 0;
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
        },

        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },

        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },

        restoreCart: (state, action: PayloadAction<ICartItem[]>) => {
            state.items = action.payload;
            cartSlice.caseReducers.calculateTotals(state);
        },

        calculateTotals: (state) => {
            state.totalQuantity = state.items.reduce(
                (total, item) => total + item.quantity,
                0,
            );
            state.totalPrice = state.items.reduce((total, item) => {
                const price = parseFloat(item.product.offers_min_price) || 0;
                return total + price * item.quantity;
            }, 0);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(saveCartToStorage.pending, (state) => {
                state.loading = true;
            })
            .addCase(saveCartToStorage.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(saveCartToStorage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to save cart';
            })
            .addCase(loadCartFromStorage.pending, (state) => {
                state.loading = true;
            })
            .addCase(loadCartFromStorage.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
                cartSlice.caseReducers.calculateTotals(state);
            })
            .addCase(loadCartFromStorage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    setLoading,
    setError,
    restoreCart,
} = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotalQuantity = (state: RootState) =>
    state.cart.totalQuantity;
export const selectCartTotalPrice = (state: RootState) => state.cart.totalPrice;
export const selectCartLoading = (state: RootState) => state.cart.loading;
export const selectCartError = (state: RootState) => state.cart.error;

export const selectCartItemById = (productUuid: string) => (state: RootState) =>
    state.cart.items.find((item) => item.productUuid === productUuid);

export const selectCartItemQuantity =
    (productUuid: string) => (state: RootState) =>
        state.cart.items.find((item) => item.productUuid === productUuid)
            ?.quantity || 0;

export const selectIsInCart = (productUuid: string) => (state: RootState) =>
    state.cart.items.some((item) => item.productUuid === productUuid);

export default cartSlice.reducer;
