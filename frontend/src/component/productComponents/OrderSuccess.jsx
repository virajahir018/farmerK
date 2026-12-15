
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API } from "../../util/api/userApi";
import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";

export default function OrderSuccess() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await API.get(`/order/${id}`);

                setOrder(response.data.order);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch order"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading order details...
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="text-center py-20">
                <p className="text-red-600">
                    {error || "Order not found"}
                </p>

                <button
                    onClick={() => navigate("/")}
                    className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg"
                >
                    Go Home
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center px-4 py-10">

            <div className="bg-white shadow-lg rounded-2xl p-8 max-w-xl w-full">

                <div className="flex justify-center mb-4">
                    <FaCheckCircle className="text-green-500 text-6xl" />
                </div>

                <h1 className="text-2xl font-bold text-center">
                    Order Placed Successfully!
                </h1>

                <p className="text-center text-gray-500 mt-2">
                    Thank you for shopping with FarmerK.
                </p>

                <div className="bg-gray-50 rounded-xl p-5 mt-7 space-y-3">

                    <div className="flex justify-between gap-3">
                        <span>Order ID</span>
                        <span className="font-semibold break-all text-right">
                            {order._id}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span>Payment Method</span>
                        <span className="font-semibold text-green-700">
                            Cash on Delivery
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span>Order Status</span>
                        <span className="font-semibold">
                            {order.orderStatus}
                        </span>
                    </div>

                    <div className="border-t pt-3 flex justify-between">
                        <span className="font-semibold">
                            Total Amount
                        </span>
                        <span className="font-bold text-green-700">
                            ₹{order.totalPrice}
                        </span>
                    </div>

                </div>

                <h2 className="font-bold text-lg mt-7 mb-3">
                    Ordered Products
                </h2>

                <div className="space-y-3">

                    {order.items.map((item, index) => (
                        <div
                            key={item._id || index}
                            className="flex justify-between border-b pb-3 gap-3"
                        >
                            <div>
                                <p className="font-semibold">
                                    {item.name}
                                </p>

                                <p className="text-sm text-gray-500">
                                    ₹{item.price} × {item.quantity}
                                </p>
                            </div>

                            <p className="font-semibold">
                                ₹{item.subtotal}
                            </p>
                        </div>
                    ))}

                </div>

                <button
                    onClick={() => navigate("/")}
                    className="mt-7 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                >
                    <FaShoppingBag />
                    Continue Shopping
                </button>

            </div>

        </div>
    );
}
