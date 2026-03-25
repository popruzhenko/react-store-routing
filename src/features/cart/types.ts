export type CartItem = { 
    id: number, 
    title: string, 
    price: number, 
    qty: number, 
    thumbnail?: string 
}
export type CartState = { 
    items: CartItem[],
    totalQty: number
}

