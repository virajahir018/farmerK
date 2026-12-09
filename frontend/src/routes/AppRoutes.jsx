import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../component/Home'
import Login from '../userComponents/Login'
import Profile from '../userComponents/Profile'
import UpdateUser from '../userComponents/UpdateUser'
import VerifyUser from '../userComponents/VerifyUser'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/update-User' element={<UpdateUser />} />
            <Route path='/verify-User' element={<VerifyUser />} />
        </Routes>
    )
}

