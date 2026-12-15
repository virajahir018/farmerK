
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../redux/AuthSlice.js.jsx";

export default function Login() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector(
        (state) => state.auth
    );

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            await dispatch(
                loginUser({ email, password })
            ).unwrap();//API successful ho toh actual payload return karta hai.
            // API fail ho toh error throw karta hai.

            navigate("/");

        } catch (error) {
            console.log("Login failed:", error);
        }
    };

    const handleRegister = () => {
        navigate("/verify-user");
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <form
                onSubmit={handleLogin}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >

                <h1 className="text-3xl font-bold text-green-900 mb-6 text-center">
                    FarmerK Login
                </h1>

                <label className="block mb-2 font-medium">
                    Email
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full border rounded-lg p-3 mb-5"
                />

                <label className="block mb-2 font-medium">
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full border rounded-lg p-3 mb-5"
                />

                {error && (
                    <p className="text-red-600 mb-4">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-900 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <div className="mt-5 text-center">
                    <p className="text-gray-600 mb-2">
                        If you're not registered yet, click here to
                    </p>

                    <button
                        type="button"
                        onClick={handleRegister}
                        className="text-green-800 font-semibold hover:text-green-950 hover:underline transition"
                    >
                        Register Now
                    </button>
                </div>
            </form>

        </div>
    );
}
