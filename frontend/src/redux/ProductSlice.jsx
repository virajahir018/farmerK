import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API } from "../util/api/userApi";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async (page, thunkAPI) => {
    try {
        const response = await API.get("/products/all", {
            params: {
                page: page
            },
            signal: thunkAPI.signal
        })

        // console.log(response.data)
        return response.data;

    } catch (error) {
        return thunkAPI.rejectWithValue(
            error.response?.data?.message || error.message
        );
    }
});

const initialState = {
    products: [],
    page: 1,
    limit: 4,
    totalProduct: 0,
    totalPages: 0,
    loading: false,
    error: null
}

const productSlice = createSlice({
    name: "products",

    initialState,

    reducers: {
        setPage: (state, action) => {
            state.page = action.payload
        }
    },

    extraReducers: (builder) => {

        builder

            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;

                state.products = action.payload.products;
                state.totalProduct = action.payload.totalProduct;
                state.totalPages = action.payload.totalPages;
            })

            .addCase(fetchProducts.rejected, (state, action) => {
                if (action.meta.aborted) return;

                state.loading = false;
                state.error = action.payload || action.error.message
            })
    }
});

export const { setPage } = productSlice.actions;

export default productSlice.reducer;