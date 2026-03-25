import { addToCart } from '../features/cart/cartSlice'
import type { AppDispatch } from '../app/store'
import type { Product } from '../app/types'
import { useDispatch } from 'react-redux'

interface dataCard {
    product: Product
}

export const Card = (dataCard: dataCard) => {

    const dispatch = useDispatch<AppDispatch>();

    const addItemHandler = () => {
        const CartItem = {
            id: dataCard.product.id,
            title: dataCard.product.title,
            price: dataCard.product.price,
            qty: 1,
            thumbnail: dataCard.product.thumbnail
        }
        dispatch(addToCart(CartItem))
    }

    return (
        <div key={dataCard.product.id} className='product-card'>
            <div className='card-container'>
                <div className='product-thumbnail'>
                    <img src={dataCard.product.thumbnail} alt={dataCard.product.title} />
                </div>
                <h4 className='product-title'><p>{dataCard.product.description}</p></h4>
                <p className='product-price'>${dataCard.product.price}</p>
                <button className='add-to-cart' onClick={addItemHandler}>+ Add to cart</button>
            </div>
        </div>
    )
}