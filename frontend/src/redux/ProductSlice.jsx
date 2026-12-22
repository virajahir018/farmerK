import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API } from "../util/api/userApi";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async ({ page = 1, searchName = "", maxPrice, category } = {}, thunkAPI) => {
    try {
        const response = await API.get("/products/all", {
            params: {
                page,
                name: searchName,
                maxPrice,
                category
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

export const fetchMyProducts = createAsyncThunk(
    "myProducts/fetchMyProducts",
    async (_, thunkAPI) => {
        try {
            const response = await API.get("/products/my-products", {
                signal: thunkAPI.signal
            });

            return response.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

const initialState = {

    products: [],
    totalProduct: 0,

    myProducts: [],
    totalmyProducts: 0,

    page: 1,
    limit: 8,
    totalPages: 0,
    searchName: null,
    maxPrice: 500,
    category: null,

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
        },
        setCategory: (state, action) => {
            state.category = state.category === action.payload ? "" : action.payload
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

            // My Products

            .addCase(fetchMyProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchMyProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.myProducts = action.payload.myProducts;
                state.totalmyProducts = action.payload.totalmyProducts;
            })

            .addCase(fetchMyProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            });
    }
});

export const { setPage, setSearchName, setMaxPrice, setCategory } = productSlice.actions;

export default productSlice.reducer;