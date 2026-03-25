import { goToStep, setContact } from '../features/purchaseJourney/purchaseJourneySlice'
import type { ContactFormData } from '../validation/contactSchema'
import { contactSchema } from '../validation/contactSchema'
import type { RootState, AppDispatch } from '../app/store'
import { useSelector, useDispatch } from 'react-redux'
import { yupResolver } from '@hookform/resolvers/yup'
import { useNavigate } from "react-router-dom"

import { useForm } from 'react-hook-form'
export const ContactInfoPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    

    const proceedToNextStep = () => {
        dispatch(goToStep('shipping'));
    }

    const contactInfo = useSelector((state: RootState) => state.purchaseJourney.contact);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        mode: 'onBlur',
        resolver: yupResolver(contactSchema),
        defaultValues: contactInfo || {
            firstName: '',
            lastName: '',
            email: '',
            phone: ''
        }    
    });

    const onSubmit = (data: ContactFormData) => {
        dispatch(setContact(data));
        proceedToNextStep();
        navigate('/checkout/shipping');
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
            <div className='title-checkout'>Contact information</div>
            <div className='form-container'>
                <form className='form-contact' onSubmit={handleSubmit(onSubmit)} noValidate>
                    <label>
                        First name*
                        <input type='text' placeholder='Enter your first name'
                        {...register('firstName')}></input>
                        {errorLayout(errors.firstName)}
                    </label>
                    <label>
                        Last name*
                        <input type='email' placeholder='Enter your last name'
                        {...register('lastName')}></input>
                        {errorLayout(errors.lastName)}
                    </label>
                    <label>
                        Email*
                        <input type='email' placeholder='Enter your email'
                        {...register('email')}></input>
                        {errorLayout(errors.email)}
                    </label>    
                    <label>
                        Phone*
                        <input type='tel' placeholder='Enter your phone'
                        {...register('phone')}></input>
                        {errorLayout(errors.phone)}
                    </label>
                    <button type='submit' className='next-step form-btn' disabled={isSubmitting}>Next step</button>
                </form>
            </div>
        </>
    )
}