import { NavLink, Outlet } from "react-router-dom"
import type { RootState } from '../app/store'
import { useSelector } from "react-redux"


export const PurchaseJourneyLayout = () => {
    const { currentStep, completedSteps } = useSelector((state: RootState) => state.purchaseJourney);
    
    const styleNavRow = (step: string) => {
        return currentStep == step ? 'nav-row current-position' : 'nav-row'
    }

    const capitalizeFirstLetter = (string: string) => {
        return string.charAt(0).toUpperCase() + string.slice(1)
    }

    const reqRef = (step: string) => {
        if(completedSteps.includes(step)) {
            return <NavLink to={step} className={({isActive}) => isActive ? 'nav-row current-position' : 'nav-row'}>{capitalizeFirstLetter(step)} information</NavLink>
        } else {
            return <span className={styleNavRow(step)}>{capitalizeFirstLetter(step)} information</span>
        }
    }

    const navRow = () => {
        if(currentStep !== 'order') {
            return (
                <nav className="checkout-navigation">
                    <NavLink to='cart' className={({isActive}) => isActive ? 'nav-row current-position' : 'nav-row'}>Cart</NavLink>
                    <span className="nav-row"> &gt; </span>
                    {reqRef('contact')}
                    <span className="nav-row"> &gt; </span>
                    {reqRef('shipping')}
                </nav>
            )
        }
    }

    return (
        <div className="checkout-container">
            {navRow()}
            <Outlet/>
        </div>
    )
}