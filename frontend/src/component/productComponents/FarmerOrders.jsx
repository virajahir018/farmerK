
import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";

export default function FarmerOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await API.get("/order/farmer/all");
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
        return <p className="text-center py-10">Loading orders...</p>;
    }

    if (error) {
        return <p className="text-center text-red-600 py-10">{error}</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold mb-8">
                    Orders for My Products
                </h1>

                {orders.length === 0 ? (
                    <div className="bg-white p-10 rounded-xl text-center">
                        <h2 className="text-xl font-semibold">
                            No Orders Yet
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Orders containing your products will appear here.
                        </p>
                    </div>
                ) : (

                    <div className="space-y-6">

                        {orders.map((order) => (

                            <div
                                key={order._id}
                                className="bg-white rounded-xl shadow p-6"
                            >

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
                                            Status
                                        </p>
                                        <p className="font-semibold text-green-700">
                                            {order.orderStatus}
                                        </p>
                                    </div>

                                </div>

                                <div className="py-4 space-y-4">

                                    {order.items.map((item, index) => (

                                        <div
                                            key={item.product._id || index}
                                            className="flex items-center gap-4"
                                        >

                                            <img
                                                src={item.product.images?.[0]?.image}
                                                alt={item.product.name}
                                                className="w-20 h-20 object-cover rounded-lg"
                                            />

                                            <div className="flex-1">
                                                <h3 className="font-semibold">
                                                    {item.product.name}
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    ₹{item.product.price} × {item.quantity}
                                                </p>
                                            </div>

                                            <p className="font-semibold">
                                                ₹{item.product.price * item.quantity}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                                <div className="border-t pt-4 flex justify-between gap-3">

                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Payment
                                        </p>
                                        <p className="font-semibold">
                                            {order.paymentMethod}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-sm text-gray-500">
                                            Your Products Total
                                        </p>
                                        <p className="text-xl font-bold text-green-700">
                                            ₹{order.farmerTotal}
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
