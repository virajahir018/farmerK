
import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";
import { FaShoppingCart } from "react-icons/fa";
import { FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Cart() {

    const [items, setItems] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    // GET CART
    const fetchCart = async () => {
        try {
            setLoading(true);

            const response = await API.get("/cart/all");

            setItems(response.data.items || []);
            setTotalPrice(response.data.totalPrice || 0);

        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to load cart"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    // REMOVE PRODUCT
    const removeProduct = async (id) => {
        try {
            await API.post(`/cart/delete/${id}`);

            // Refresh cart after deleting
            await fetchCart();

        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to remove product"
            );
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20 text-lg">
                Loading Cart...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                    <FaShoppingCart className="text-green-600" />
                    My Cart
                </h1>

                {error && (
                    <p className="text-red-600 mb-4">{error}</p>
                )}

                {items.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-10 text-center">
                        <FaShoppingCart className="text-5xl text-gray-300 mx-auto mb-4" />

                        <h2 className="text-xl font-semibold text-gray-700">
                            Your cart is empty
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Add some products to your cart.
                        </p>
                    </div>

                ) : (

                    <div className="flex flex-col gap-6">

                        {/* CART ITEMS */}
                        <div className="space-y-4">

                            {items.map((item) => (
                                <div
                                    key={item.product._id}
                                    className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-4"
                                >
                                    <img
                                        src={item.product.images?.[0]?.image}
                                        alt={item.product.name}
                                        className="w-full sm:w-32 h-32 object-cover rounded-lg"
                                    />

                                    <div className="flex-1">
                                        <h2 className="text-lg font-semibold text-gray-800">
                                            {item.product.name}
                                        </h2>

                                        <p className="text-green-700 font-semibold mt-2">
                                            ₹{item.product.price}
                                        </p>

                                        <p className="text-gray-600 mt-2">
                                            Quantity: {item.quantity}
                                        </p>

                                        <p className="font-semibold text-gray-800 mt-2">
                                            Subtotal: ₹{item.subtotal}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => removeProduct(item.product._id)}
                                        className="text-red-500 hover:text-red-700 self-start"
                                        title="Remove product"
                                    >
                                        <FiTrash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* PRICE SUMMARY - BOTTOM */}
                        <div className="bg-white rounded-xl shadow-sm p-6">

                            <h2 className="text-xl font-bold text-gray-800 mb-5">
                                Order Summary
                            </h2>

                            <div className="flex justify-between text-gray-600 mb-3">
                                <span>Total Items</span>
                                <span>{items.length}</span>
                            </div>

                            <div className="border-t pt-4 flex justify-between font-bold text-lg">
                                <span>Total Price</span>
                                <span className="text-green-700">
                                    ₹{totalPrice}
                                </span>
                            </div>

                            <button
                                onClick={() => navigate("/checkout")}
                                disabled={loading}
                                className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition">
                                Proceed to Checkout
                            </button>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}
