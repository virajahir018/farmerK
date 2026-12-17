import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API } from "../util/api/userApi";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async ({ page = 1, searchName = "", maxPrice } = {}, thunkAPI) => {
    try {
        const response = await API.get("/products/all", {
            params: {
                page,
                name: searchName,
                maxPrice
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
    limit: 8,
    searchName: null,
    maxPrice: 500,
    totalProduct: 0,
    totalPages: 0,
    currentRequestId: null,
    loading: false,
    error: null
}

const productSlice = createSlice({
    name: "products",

    initialState,

    reducers: {
        setPage: (state, action) => {
            state.page = action.payload
        },
        setSearchName: (state, action) => {
            state.searchName = action.payload
            state.page = 1
        },
        setMaxPrice: (state, action) => {
            state.maxPrice = action.payload
            state.page = 1
        }
    },

    extraReducers: (builder) => {

        builder

            .addCase(fetchProducts.pending, (state, action) => {
                state.loading = true;
                state.error = null;
                state.currentRequestId = action.meta.requestId;
            })

            .addCase(fetchProducts.fulfilled, (state, action) => {

                if (state.currentRequestId !== action.meta.requestId) {
                    return;
                }

                state.loading = false;
                state.currentRequestId = null;

                state.products = action.payload.products;
                state.totalProduct = action.payload.totalProduct;
                state.totalPages = action.payload.totalPages;
            })

            .addCase(fetchProducts.rejected, (state, action) => {

                if (state.currentRequestId !== action.meta.requestId) {
                    return;
                }

                state.loading = false;
                state.currentRequestId = null;

                if (action.meta.aborted) return;

                state.error = action.payload || action.error.message
            })
    }
});

export const { setPage, setSearchName, setMaxPrice } = productSlice.actions;

export default productSlice.reducer;