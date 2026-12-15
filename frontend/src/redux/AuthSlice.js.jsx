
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

export const logoutUser = createAsyncThunk(
    "auth/logoutUser",

    async (_, thunkAPI) => {
        try {
            const response = await API.post("/user/logout");

            console.log(response.data)
            return response.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Logout failed"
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
            // console.log(response.data)
            return response.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Not logged in"
            );
        }
    }
);

export const updateProfile = createAsyncThunk(
    "auth/updateProfile",

    async (data, thunkAPI) => {
        try {
            const response = await API.post("/user/update", {
                data
            });

            return response.data.user;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Profile update failed"
            );
        }
    }
);

// INITIAL STATE
const initialState = {
    user: null,
    data: null,
    isLogin: false,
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
            state.isLogin = false;
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder

            // LOGIN
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.isLogin = true;

                // Backend should return safe user details
                state.user = action.payload.user || null;
            })

            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })

            // CHECK AUTH SUCCESS
            .addCase(checkAuth.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(checkAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user || null;
                state.isLogin = true;
                state.initialized = true;

            })

            .addCase(checkAuth.rejected, (state) => {
                state.loading = false;
                state.user = null;
                state.isLogin = false;
                state.initialized = true;
            })

            // Logout 
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.user = null;
                state.isLogin = false;
            })

            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            })

            // Update User
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })

            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
});


export const { logoutSuccess } = authSlice.actions;

export default authSlice.reducer;
