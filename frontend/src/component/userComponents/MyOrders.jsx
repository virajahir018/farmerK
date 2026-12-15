
import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";
import { FaBoxOpen } from "react-icons/fa";

export default function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.get("/order/all");

                setOrders(response.data.orders);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch orders"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading orders...
            </div>
        );
    }

    if (error) {
        return (
            <p className="text-center text-red-600 py-20">
                {error}
            </p>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
                    <FaBoxOpen className="text-green-600" />
                    My Orders
                </h1>

                {orders.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-10 text-center">

                        <FaBoxOpen className="text-5xl text-gray-300 mx-auto mb-4" />

                        <h2 className="text-xl font-semibold">
                            No Orders Yet
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Your orders will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-6">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white rounded-xl shadow-sm p-6"
                            >

                                {/* ORDER HEADER */}
                                <div className="flex flex-col sm:flex-row justify-between gap-3 border-b pb-4">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order ID
                                        </p>

                                        <p className="font-semibold break-all">
                                            {order._id}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order Date
                                        </p>

                                        <p className="font-semibold">
                                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Order Status
                                        </p>

                                        <span className="inline-block mt-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {order.orderStatus}
                                        </span>
                                    </div>

                                </div>

                                {/* PRODUCTS */}
                                <div className="py-4 space-y-4">

                                    {order.items.map((item, index) => (

                                        <div
                                            key={item._id || index}
                                            className="flex justify-between items-center gap-3"
                                        >

                                            <div>
                                                <h3 className="font-semibold text-gray-800">
                                                    {item.name}
                                                </h3>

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

                                {/* ORDER FOOTER */}
                                <div className="border-t pt-4 flex flex-col sm:flex-row justify-between gap-3">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Payment Method
                                        </p>

                                        <p className="font-semibold">
                                            Cash on Delivery
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Total Amount
                                        </p>

                                        <p className="text-xl font-bold text-green-700">
                                            ₹{order.totalPrice}
                                        </p>
                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}
