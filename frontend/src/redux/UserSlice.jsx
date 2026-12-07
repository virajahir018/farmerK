
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API } from "../util/api/userApi";

// LOGIN API
export const loginUser = createAsyncThunk(
    "auth/loginUser",

    async ({ email, password }, thunkAPI) => {
        try {
            const response = await API.post("/user/login", {
                email,
                password
            });
            console.log(response.data)
            return response.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Login failed"
            );
        }
    }
);


// CHECK LOGIN SESSION
export const checkAuth = createAsyncThunk(
    "auth/checkAuth",

    async (_, thunkAPI) => {
        try {
            const response = await API.get("/user/profile");

            console.log(response.data);

            return response.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Not logged in"
            );
        }
    }
);


// INITIAL STATE
const initialState = {
    email: null,
    password: null,
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    initialized: false
};


const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        logoutSuccess: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.error = null;
        }

        // loginUser: (state, action) => {
        //     state.email = action.payload
        //     state.password = action.payload
        // }
    },

    extraReducers: (builder) => {
        builder

            // LOGIN PENDING
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // LOGIN SUCCESS
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isAuthenticated = true;

                // Backend should return safe user details
                state.user = action.payload.user || null;
            })

            // LOGIN ERROR
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })

            // CHECK AUTH SUCCESS
            .addCase(checkAuth.fulfilled, (state, action) => {
                state.user = action.payload.user || null;
                state.isAuthenticated = true;
                state.initialized = true;
            })

            // CHECK AUTH FAILED
            .addCase(checkAuth.rejected, (state) => {
                state.user = null;
                state.isAuthenticated = false;
                state.initialized = true;
            });
    }
});


export const { logoutSuccess } = authSlice.actions;

export default authSlice.reducer;
