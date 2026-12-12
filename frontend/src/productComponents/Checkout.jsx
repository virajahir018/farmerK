
import React, { useState } from "react";
import { API } from "../util/api/userApi";
import { useNavigate } from "react-router-dom";

export default function Checkout() {

    const navigate = useNavigate();

    const [address, setAddress] = useState({
        contact: "",
        city: "",
        state: "",
        country: "India",
        pinCode: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value
        });
    };

    const handlePlaceOrder = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.post("/order/place", {
                deliveryAddress: address
            });

            navigate("/order-success", {
                state: {
                    order: response.data.order
                }
            });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to place order"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

                <h1 className="text-2xl font-bold mb-6">
                    Checkout
                </h1>

                <h2 className="font-semibold text-lg mb-4">
                    Delivery Address
                </h2>

                {[
                    { name: "contact", placeholder: "Contact Number" },
                    { name: "city", placeholder: "City" },
                    { name: "state", placeholder: "State" },
                    { name: "country", placeholder: "Country" },
                    { name: "pinCode", placeholder: "PIN Code" }
                ].map((field) => (
                    <input
                        key={field.name}
                        type="text"
                        name={field.name}
                        placeholder={field.placeholder}
                        value={address[field.name]}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3 mb-4 outline-none focus:ring-2 focus:ring-green-500"
                    />
                ))}

                <div className="border rounded-lg p-4 mb-5">
                    <h3 className="font-semibold">
                        Payment Method
                    </h3>

                    <p className="text-gray-600 mt-2">
                        Cash on Delivery (COD)
                    </p>
                </div>

                {error && (
                    <p className="text-red-600 mb-4">
                        {error}
                    </p>
                )}

                <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold"
                >
                    {loading ? "Placing Order..." : "Place Order"}
                </button>

            </div>
        </div>
    );
}
