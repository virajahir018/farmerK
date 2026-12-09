import React from 'react'
import Navbar from './component/Navbar.jsx';
import AppRoutes from './routes/AppRoutes';
import "./index.css";
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { checkAuth } from './redux/AuthSlice.js';

export default function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  return (
    <div>
      <Navbar />
      <AppRoutes />
    </div>
  )
}