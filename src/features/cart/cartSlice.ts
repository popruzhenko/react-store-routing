import type { PayloadAction } from "@reduxjs/toolkit"
import type { CartItem, CartState } from "./types"
import { createSlice } from "@reduxjs/toolkit"


const initialState: CartState = { items: [], totalQty: 0 };

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action: PayloadAction<CartItem>) {
            const i = state.items.findIndex(x => x.id === action.payload.id);
            if(i >= 0) {
                state.items[i].qty += 1;
                state.totalQty += 1;
            } else {
                state.items = [...state.items, action.payload];
                state.totalQty += 1;
            }
        },

        removeFromCart(state, action: PayloadAction<number>) {
            state.items = state.items.filter(x => x.id !== action.payload);
            state.totalQty = state.items.reduce((total, item) => total + item.qty, 0);
        },

        removeQtyFromCart(state, action: PayloadAction<number>) {
            const i = state.items.findIndex(x => x.id === action.payload);
        
            if(i >= 0 && state.items[i].qty > 1) {
                state.items[i].qty -= 1;
                state.totalQty -= 1;
            }
        },

        setQty(state, action: PayloadAction<{id: number, qty: number}>) {
            const item = state.items.find(x => x.id === action.payload.id);
            if (item) item.qty = Math.max(1, action.payload.qty);
        },

        clearCart() {
            return initialState;
        }
    }
})

export const { addToCart, removeFromCart, removeQtyFromCart, setQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;