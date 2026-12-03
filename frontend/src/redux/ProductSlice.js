import { createAsyncThunk } from "@reduxjs/toolkit";
import { productPagi } from "../util/api/userApi";

export const fetchProducts = createAsyncThunk("product/fetchProducts", async (page, thunkAPI) => {
    try {
        const response = await productPagi()
    } catch (error) {

    }
})