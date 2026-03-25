import { configureStore } from "@reduxjs/toolkit"
import productReducer from "../features/products/productsSlice"
import cartReducer from "../features/cart/cartSlice"
import purchaseJourneyReducer from "../features/purchaseJourney/purchaseJourneySlice"

export const store = configureStore({
    reducer: {
        products: productReducer,
        cart: cartReducer,
        purchaseJourney: purchaseJourneyReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch