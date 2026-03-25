import { resetJourney } from '../features/purchaseJourney/purchaseJourneySlice'
import { ConfirmedCart } from '../components/ConfirmedCart'
import { clearCart } from '../features/cart/cartSlice'
import confirmedImg from '../assets/confirmed.svg'
import type { AppDispatch } from '../app/store'
import type { RootState } from '../app/store'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'


export const ConfirmingOrderPage = () => {
    
    const dispatch = useDispatch<AppDispatch>();

    const { contact, shipping, order } = useSelector((state: RootState) => state.purchaseJourney);

    const subTotal = order?.cart.items.reduce((sum, item) => { 
        return sum + item.price * item.qty;
    }, 0);

    const total = (order?.shippingCost || 0) + (order?.taxAmount || 0) + (subTotal || 0);

    const continueShopping = () => {
        dispatch(resetJourney());
        dispatch(clearCart());
    }

    return (
        <div className="container-confirmed-order">
            <div className='thank-block'>
                <img src={confirmedImg} alt='Thank you'></img>
                <div className='thank-title'>Thank you for your order!</div>
                <div className='thank-subtitle'>The order confirmation email with details of your order and a link to track its progress has been sent to your email address.</div>
                <div className='tracking'>Your order # is {order?.orderId} - PENDING</div>
                <div className='order-date'>Order Date: {order?.orderDate}</div>
            </div>
            <div className='order-details'>
                <div className='client-info'>
                    <div className='contact-info'>
                        <h3 className='title'>Contact information</h3>
                        <div className='info-name'>{contact?.firstName + ' ' + contact?.lastName}</div>
                        <div className='info-email'>{contact?.email}</div>
                        <div className='info-number'>{contact?.phone}</div>
                    </div>
                    <div className='shipping-info'>
                        <h3 className='title'>Shipping information</h3>
                        <div className='info-address'>{shipping?.address}, {shipping?.apartment}</div>
                        <div className='info-city'>{shipping?.state}, {shipping?.city}, {shipping?.zip}</div>
                        <div className='info-country'>{shipping?.countryOrRegion}</div>
                    </div>
                </div>
                <div className='order-summary'>
                    <div className='title'>Order summary</div>
                    <div className='cart'>
                        {order?.cart.items.map((item) => (
                            <ConfirmedCart key={item.id} product={item} />
                        ))}
                    </div>
                    <div className='total-amount'>
                        <span>Subtotal:</span><span className='price'>${subTotal}</span>
                        <span>Shipping & Handling:</span><span className='price'>${order?.shippingCost}</span>
                        <span>Tax:</span><span className='price'>${order?.taxAmount}</span>
                        <span className='bold'>Grand Total:</span><span className='price bold'>${total}</span>
                    </div>
                </div>
            </div>
            <Link to='/' className="next-step" onClick={continueShopping}>Continue shopping</Link>
        </div>            
    )
}