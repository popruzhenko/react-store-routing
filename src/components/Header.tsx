import type { RootState } from '../app/store'
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export const Header = () => {   
    const { items, totalQty } = useSelector((state: RootState) => state.cart);
    
    return (
        <header>
            <div className="container">
                <Link to='/' className="logo-box">
                    <div className="draw-box">
                        <div className="rhombus"></div>
                        <div className="rhombus"></div>
                    </div>
                    <p className="logo">OfficeChairs</p>
                </Link>

                <Link to='/checkout/cart' className="button-cart">Cart <div className=
                {items.length > 0 ? 'grade-amount flex' : 'grade-amount hide'}>{totalQty}</div></Link>
            </div>
        </header>
    )
}