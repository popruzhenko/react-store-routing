import type { ShippingFormData } from "../../validation/shippingSchema";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { CartState } from "../cart/types";

export type PurchaseStep = "cart" | "contact" | "shipping" | "order";

export type ContactForm = {
    firstName: string,
    lastName: string,
    email: string,
    phone: string
}

export type OrderInfo = {
    orderId: string,
    orderDate: string,
    cart: CartState,
    shippingCost?: number,
    taxAmount?: number
}


export interface PurchaseJourneyState {
    currentStep: PurchaseStep,
    completedSteps: string[],
    contact?: ContactForm,
    shipping?: ShippingFormData
    order?: OrderInfo
}

const initialState: PurchaseJourneyState = {
    currentStep: 'cart',
    completedSteps: ['cart'],
}

const purchaseJourneySlice = createSlice({
    name: 'purchaseJorney',
    initialState,
    reducers: {
        setContact(state, action: PayloadAction<ContactForm>) {
            state.contact = action.payload;

            if(!state.completedSteps.includes('contact')) {
                state.completedSteps = [...state.completedSteps, 'contact'];
            }

            state.currentStep = 'shipping';
        },

        setShipping(state, action: PayloadAction<{shipping: ShippingFormData, cart: CartState}>) {
            state.shipping = action.payload.shipping;

            if(!state.completedSteps.includes('shipping')) {
                state.completedSteps = [...state.completedSteps, 'shipping'];
            }

            const time = new Date();
            const orderId = time.getTime().toString().padStart(9, "0");
            const orderDate = time.toLocaleDateString('en-GB', {day: '2-digit', month: 'short', year: 'numeric'});
            state.order = {
                orderId,
                orderDate,
                cart: action.payload.cart,
                shippingCost: 0,
                taxAmount: 0
            };

            state.currentStep = 'order';
        },

        goToStep(state, action: PayloadAction<PurchaseStep>) {
            state.currentStep = action.payload;
            if(!state.completedSteps.includes(action.payload)) {
                state.completedSteps = [...state.completedSteps, action.payload];
            }
        },
        
        resetJourney() {
            return initialState;
        }
    }
})

export const { setContact, setShipping, goToStep, resetJourney } = purchaseJourneySlice.actions;
export default purchaseJourneySlice.reducer;