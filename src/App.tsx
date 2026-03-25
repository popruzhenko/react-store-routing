import { PurchaseJourneyLayout } from './pages/PurchaseJourneyLayout'
import { ConfirmingOrderPage } from './pages/ConfirmingOrderPage'
import { ShipmentInfoPage } from './pages/ShipmentInfoPage'
import { Route, Routes, Navigate } from 'react-router-dom'
import { ContactInfoPage } from './pages/ContactInfoPage'
import { ProductPage } from './pages/ProductPage'
import {CartPage} from './pages/CartPage'
import { Layout } from './pages/Layout'
import './App.css'

function App() {
  
  return (
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index path='/' element={<ProductPage/>}></Route>
        <Route path='checkout' element={<PurchaseJourneyLayout/>}>
          <Route index element={<Navigate to='cart' replace />}></Route>
          <Route path='cart' element={<CartPage/>}></Route>
          <Route path='contact' element={<ContactInfoPage/>}></Route>
          <Route path='shipping' element={<ShipmentInfoPage/>}></Route>
        </Route>
        <Route path='order' element={<ConfirmingOrderPage/>}></Route>
      </Route>
    </Routes>      
  )
}

export default App
