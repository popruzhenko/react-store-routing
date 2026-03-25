import type { RootState } from '../app/store'
import { Card } from '../components/Card'
import { useSelector } from 'react-redux'

export const ProductPage = () => {
    const { items } = useSelector((state: RootState) => state.products);
    const productsList = items.map(p => {
        return <Card product={p}></Card>
    })
    
    return (
        <div className='container list-container'>
            {
            ...productsList
            }   
        </div> 
    );
}