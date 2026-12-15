
import React, { useState } from 'react'
import { API } from '../../util/api/userApi';
import { useNavigate } from 'react-router-dom';

export default function RegisterUSer() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const registerUser = async () => {
        try {
            setLoading(true);

            const response = await API.post("/user/register", {
                name,
                password
            });

            console.log(response.data);

            return true;

        } catch (error) {
            console.log(error?.response?.data?.message || error.message);
            return false;

        } finally {
            setLoading(false);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim() || !password.trim()) {
            return;
        }

        const success = await registerUser();

        if (success) {
            navigate("/login");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >
                <h1 className="text-2xl font-bold text-green-900 mb-6 text-center">
                    FarmerK Register
                </h1>

                <label className="block mb-2 font-medium">
                    Name
                </label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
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

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-800 text-white py-3 rounded-lg hover:bg-green-900 disabled:opacity-50"
                >
                    {loading ? "Registering..." : "Register"}
                </button>

            </form>
        </div>
    )
}
