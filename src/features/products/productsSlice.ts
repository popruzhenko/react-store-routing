import { createSlice } from "@reduxjs/toolkit"
import type { ProductsState } from "./types"
import axios from "axios"

const axiosProducts = async () => {
    return (await axios.get('https://dummyjson.com/products')).data.products;
}

const initialState: ProductsState = {
    items: await axiosProducts(), 
    status: 'idle'
}

const productSlice = createSlice({ 
    name: 'products', 
    initialState,
    reducers: {}
})

export default productSlice.reducer