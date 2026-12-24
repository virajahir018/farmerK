import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../component/Home'
import Login from '../component/userComponents/Login'
import Profile from '../component/userComponents/Profile'
import UpdateUser from '../component/userComponents/UpdateUser'
import VerifyUser from '../component/userComponents/VerifyUser'
import RegisterUSer from '../component/userComponents/RegisterUSer'
import ProductDetails from '../component/productComponents/ProductDetails'
import Cart from '../component/productComponents/Cart'
import Checkout from '../component/productComponents/Checkout'
import OrderSuccess from '../component/productComponents/OrderSuccess'
import MyOrders from '../component/userComponents/MyOrders'
import FarmerOrders from '../component/productComponents/FarmerOrders'
import AdminDashboard from '../component/adminComponents/AdminDashboard'
import AdminLayout from '../component/adminComponents/AdminLayout'
import ManageUsers from '../component/adminComponents/ManageUsers'
import ManageFarmers from '../component/adminComponents/ManageFarmers'
import ManageProducts from '../component/adminComponents/ManageProducts'
import ManageOrders from '../component/adminComponents/ManageOrders'
import ProtectedRoutes from './ProtectedRoute'
import MyProducts from '../component/productComponents/MyProducts'
import EditProduct from '../component/productComponents/EditProduct'
import AddProduct from '../component/productComponents/AddProduct'
import { useSelector } from 'react-redux'

export default function AppRoutes() {
    const { user } = useSelector((state) => state.auth);
    return (
        <Routes>

            <Route path="/" element={
                user?.role === "admin"
                    ? <AdminLayout />
                    : <Home />
            }
            >
                {user?.role === "admin" && (
                    <Route index element={<AdminDashboard />} />
                )}
            </Route>

            <Route path='/login' element={<Login />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/update-User' element={<UpdateUser />} />
            <Route path='/verify-User' element={<VerifyUser />} />
            <Route path='/register-User' element={<RegisterUSer />} />
            <Route path='/addProduct-User' element={<AddProduct />} />
            <Route path='/product/:id' element={<ProductDetails />} />
            <Route path='/checkout' element={<Checkout />} />
            <Route path="/order-success/:id" element={<OrderSuccess />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/farmer-orders" element={<FarmerOrders />} />
            <Route path="/my-products" element={<MyProducts />} />
            <Route path="/edit-product/:id" element={<EditProduct />} />

            <Route element={<ProtectedRoutes />}>
                <Route path='/cart' element={<Cart />} />
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<ManageUsers />} />
                    <Route path="farmers" element={<ManageFarmers />} />
                    <Route path="products" element={<ManageProducts />} />
                    <Route path="orders" element={<ManageOrders />} />
                </Route>
            </Route>
        </Routes>
    )
}

