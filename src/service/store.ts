import { configureStore } from '@reduxjs/toolkit';
import { productSlice } from './reducers/product-reducer';
import { categoriesSlice } from './reducers/categories-reducer';
import { cartSlice } from './reducers/cart-reducer';

export const store = configureStore({
    reducer: {
        products: productSlice.reducer,
        categories: categoriesSlice.reducer,
        cart: cartSlice.reducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
