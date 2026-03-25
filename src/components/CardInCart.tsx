import { addToCart, removeFromCart, removeQtyFromCart } from '../features/cart/cartSlice'
import type { CartItem } from '../features/cart/types'
import type { AppDispatch } from '../app/store'
import { useDispatch } from 'react-redux'

interface dataCart {
    product: CartItem
}

export const CardInCart = (dataCart: dataCart) => {

    const dispatch = useDispatch<AppDispatch>();

    const addItemHandler = () => {
        const CartItem = {
            id: dataCart.product.id,
            title: dataCart.product.title,
            price: dataCart.product.price,
            qty: dataCart.product.qty,
            thumbnail: dataCart.product.thumbnail
        }
        dispatch(addToCart(CartItem))
    }

    const minItemHandler = () => {
        dispatch(removeQtyFromCart(dataCart.product.id))
    }

    const removeFromCartHandler = () => {
        dispatch(removeFromCart(dataCart.product.id))
    }

    const priceTotal = dataCart.product.price * dataCart.product.qty;

    return (
        <div key={dataCart.product.id} className='product-card'>
            <div className='product-thumbnail'>
                <img src={dataCart.product.thumbnail} alt={dataCart.product.title} />
            </div>
            <div className='card-container'>                    
                <div className='title-delete'>
                    <h4 className='product-title'><p>{dataCart.product.title}</p></h4>
                    <button className='quantity-btn delete' onClick={removeFromCartHandler}>Delete</button>
                </div>
                <div className='qty-tool-price'>
                    <div className='tool'>
                        <button disabled={dataCart.product.qty <= 1 ? true : false} 
                            className={dataCart.product.qty <= 1 ? 'button-disable' : 'quantity-btn'}
                            onClick={minItemHandler}
                            >-</button>
                        <p className='quantity'> {dataCart.product.qty} </p>
                        <button className='quantity-btn' onClick={addItemHandler}>+</button>
                    </div>                    
                    <p className='product-price'><span>Price:</span>${priceTotal.toFixed(2)}</p>
                </div>
            </div>
        </div>
    )
}