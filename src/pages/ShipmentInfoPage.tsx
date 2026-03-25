import { goToStep, setShipping } from '../features/purchaseJourney/purchaseJourneySlice'
import type { ShippingFormData } from '../validation/shippingSchema'
import { shippingSchema } from '../validation/shippingSchema'
import type { RootState, AppDispatch } from '../app/store'
import { useSelector, useDispatch } from 'react-redux'
import { yupResolver } from '@hookform/resolvers/yup'
import { useNavigate } from "react-router-dom"
import { useForm } from 'react-hook-form'

export const ShipmentInfoPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    

    const proceedToNextStep = () => {
        dispatch(goToStep('order'));
    }

    const shippingInfo = useSelector((state: RootState) => state.purchaseJourney.shipping);

    const defaultValues: ShippingFormData = shippingInfo ?? {
        address: "",
        apartment: "",
        city: "",
        countryOrRegion: "",
        state: "",
        zip: "",
    };
 
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ShippingFormData>({
        mode: 'onBlur',
        resolver: yupResolver(shippingSchema),
        defaultValues
    });

    const cart = useSelector((state: RootState) => state.cart);

    const onSubmit = (data: ShippingFormData) => {
        dispatch(setShipping({ shipping: data, cart}));
        proceedToNextStep();
        navigate('/order');
    }

    const errorLayout = (error: any) => {
        if(error)   {
           return <p className='error-message'>{error.message}</p>
        } else {
            return <p className='error-message-empty'></p>;
        }
    }

    return(
        <>
            <div className="title-checkout">Shipment information</div>
            <div className="form-container">
                <form className="form-shipping" onSubmit={handleSubmit(onSubmit)} noValidate>
                    <label>
                        Address (No P. O. Boxes)*
                        <input
                        type="text"
                        placeholder="Enter your address"
                        {...register("address")}
                        />
                        {errorLayout(errors.address)}
                    </label>
                    <label>
                        Apartment, suite etc. (optional)
                        <input
                        type="text"
                        placeholder="Enter your apartment information"
                        {...register("apartment")}
                        />
                        {errorLayout(errors.apartment)}
                    </label>
                    <label>
                        City*
                        <input
                        type="text"
                        placeholder="Enter your city"
                        {...register("city")}
                        />
                        {errorLayout(errors.city)}
                    </label>
                    <div className="shipping-row">
                        <label>
                            Country/Region*
                            <select {...register("countryOrRegion")}>
                                <option value="">Select your country/region</option>
                                <option value="USA">United States</option>
                                <option value="Belgium">Belgium</option>
                                <option value="Netherlands">Netherlands</option>
                            </select>
                            {errorLayout(errors.countryOrRegion)}
                        </label>
                        <label>
                            State*
                            <select {...register("state")}>
                                <option value="">Select your state</option>
                                <option value="Antwerpen">Antwerpen</option>
                                <option value="California">California</option>
                                <option value="New York">New York</option>
                            </select>
                            {errorLayout(errors.state)}
                        </label>
                        <label>
                            ZIP code*
                            <input
                                type="text"
                                placeholder="Enter your ZIP code"
                                {...register("zip")}/>
                            {errorLayout(errors.zip)}
                        </label>
                    </div>

                    <button type="submit" className="next-step form-btn" disabled={isSubmitting}>
                        Submit order
                    </button>
                </form>
            </div>
        </>
    )
}