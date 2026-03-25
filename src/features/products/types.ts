import type { Product } from "../../app/types"

export type ProductsState = { 
    items: Product[],
    status: 'idle' | 'loading' | 'succeeded' | 'failed' 
}