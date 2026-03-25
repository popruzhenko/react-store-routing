import type { CartItem } from '../features/cart/types'

interface dataCart {
    product: CartItem
}

export const ConfirmedCart = (dataCart: dataCart) => {

    const priceTotal = dataCart.product.price * dataCart.product.qty;

    const qtyIsOne = () => {
        if (dataCart.product.qty > 1) {
            return dataCart.product.qty + ' products';
        } else {
            return dataCart.product.qty + ' product'
        }
    }

    return (
        <div key={dataCart.product.id} className='product-card'>
            <div className='product-thumbnail'>
                <img src={dataCart.product.thumbnail} alt={dataCart.product.title} />
            </div>
            <div className='card-container'>                    
                <div className='title'>
                    {dataCart.product.title}
                </div>
                <div className='qty-price'>                       
                    <p className='product-price'>${priceTotal.toFixed(2)}, {qtyIsOne()}</p>
                </div>
            </div>
        </div>
    )
}