interface Review {
    rating: number,
    comment: string,
    date: Date,
    reviewerName: string,
    reviewerEmail: string
}



export interface Product {
    id: number,
    title: string,
    description: string,
    category: string,
    price: number,
    discountPercentage: number,
    rating: number,
    stock: number,
    tags: string[],
    brand: string,
    dimensions: {
        width: number,
        height: number,
        depth: number
    },
    warrantyInformation: string,
    shippingInformation: string,
    availabilityStatus: string
    reviewes: Review[],
    returnPolicy: string,
    minimumOrderQuantity: number,
    meta: {
        createdAt: Date,
        updatedAt: Date,
        barcode: number,
        qrCode: string
    },
    images: string[],
    thumbnail: string
}