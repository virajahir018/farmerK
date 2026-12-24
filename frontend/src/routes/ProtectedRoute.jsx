import React from 'react'
import { Outlet, Navigate} from 'react-router-dom'

import { useSelector } from 'react-redux'

export default function ProtectedRoutes() {
    const { user, loading } = useSelector((state) => state.auth);


    if (loading) return null;

    return user ? <Outlet /> : <Navigate to="/login" replace />

}