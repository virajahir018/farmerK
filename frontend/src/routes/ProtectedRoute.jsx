// import React from 'react'
// import { Outlet, Navigate, Link } from 'react-router-dom'

// import { useSelector } from 'react-redux'
// import Navbar from '../component/Navbar';

// export default function AppRoutes() {
//     const { user, loading } = useSelector((state) => state.auth);

//     // console.log(user, "userApproute")

//     if (!user) {
//         return <Link to="/login" />
//     }

//     return user ? <Outlet /> : <Navigate to="/login" replace />

// }