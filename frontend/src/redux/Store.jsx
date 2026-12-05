import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./ProductSlice";
import authReducer from "./UserSlice";

export const store = configureStore({
    reducer: {
        productsData: productReducer,
        auth: authReducer
    }
})