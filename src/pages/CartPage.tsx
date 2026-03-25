import { goToStep } from '../features/purchaseJourney/purchaseJourneySlice'
import type { RootState, AppDispatch } from '../app/store'
import { useSelector, useDispatch } from 'react-redux'
import { CardInCart } from '../components/CardInCart'
import { Link } from "react-router-dom"


export const CartPage = () => {    
    const dispatch = useDispatch<AppDispatch>();

    const { items } = useSelector((state: RootState) => state.cart);

    const proceedToNextStep = () => {
        dispatch(goToStep('contact'));
    }

    return(
        <>
            <div className='title-checkout'>Cart</div>
            <div className="container-products">
                {...items.map(item => (
                    <CardInCart product={item} ></CardInCart>
                ))}
            </div>
            <div className='conclusion'>
                <div><span>Together:</span><span className='bold-part'>{items.reduce((total, item) => total + item.qty, 0)} products.</span></div>
                <div><span>Sum:</span><span className='bold-part'>${items.reduce((total, item) => total + item.price * item.qty, 0).toFixed(2)}</span></div>
            </div>
           <Link to='/checkout/contact' className='next-step' onClick={proceedToNextStep}>Next step</Link>
        </>
    )
}