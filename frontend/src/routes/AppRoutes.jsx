import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../component/Home'
import Login from '../userComponents/Login'
import Profile from '../userComponents/Profile'
import UpdateUser from '../userComponents/UpdateUser'
import VerifyUser from '../userComponents/VerifyUser'
import RegisterUSer from '../userComponents/RegisterUSer'
import AddProduct from '../userComponents/AddProduct'
import ProductDetails from '../productComponents/ProductDetails'
import Cart from '../productComponents/Cart'
import Checkout from '../productComponents/Checkout'
import OrderSuccess from '../productComponents/OrderSuccess'
import MyOrders from '../userComponents/MyOrders'
import FarmerOrders from '../productComponents/FarmerOrders'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/update-User' element={<UpdateUser />} />
            <Route path='/verify-User' element={<VerifyUser />} />
            <Route path='/register-User' element={<RegisterUSer />} />
            <Route path='/addProduct-User' element={<AddProduct />} />
            <Route path='/product/:id' element={<ProductDetails />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/checkout' element={<Checkout />} />
            <Route path="/order-success/:id" element={<OrderSuccess />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/farmer-orders" element={<FarmerOrders />} />
        </Routes>
    )
}

