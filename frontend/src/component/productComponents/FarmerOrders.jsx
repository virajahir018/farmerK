
import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";
import { FaBoxOpen, FaShoppingBag } from "react-icons/fa";

const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
        case "delivered":
            return "bg-green-100 text-green-700";
        case "cancelled":
            return "bg-red-100 text-red-700";
        case "shipped":
            return "bg-blue-100 text-blue-700";
        case "processing":
            return "bg-yellow-100 text-yellow-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

export default function FarmerOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get("/order/farmer/all");

                setOrders(response.data.orders || []);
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
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600 font-medium">
                    Loading orders...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-600 bg-red-50 px-6 py-4 rounded-xl">
                    {error}
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                        Orders for My Products
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Manage orders containing your products.
                    </p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white p-10 rounded-2xl text-center shadow-sm">
                        <FaShoppingBag className="text-5xl text-gray-300 mx-auto mb-4" />

                        <h2 className="text-xl font-semibold text-gray-800">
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
                                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-6"
                            >
                                {/* Order Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">

                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                                            Order ID
                                        </p>

                                        <p className="font-semibold text-gray-800 break-all">
                                            {order._id}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                                            Order Date
                                        </p>

                                        <p className="font-semibold text-gray-800">
                                            {order.createdAt
                                                ? new Date(order.createdAt).toLocaleDateString("en-IN")
                                                : "N/A"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                                            Status
                                        </p>

                                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusStyle(order.orderStatus)}`}>
                                            {order.orderStatus || "Pending"}
                                        </span>
                                    </div>
                                </div>

                                {/* Products */}
                                <div className="py-5 space-y-5">
                                    {order.items?.map((item, index) => {
                                        const product = item.product;

                                        if (!product) return null;

                                        const image =
                                            product.images?.[0]?.image ||
                                            product.images?.[0] ||
                                            "";

                                        return (
                                            <div
                                                key={product._id || index}
                                                className="flex items-center gap-4"
                                            >
                                                {image ? (
                                                    <img
                                                        src={image}
                                                        alt={product.name || "Product"}
                                                        className="w-20 h-20 object-cover rounded-xl border border-gray-100"
                                                    />
                                                ) : (
                                                    <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center">
                                                        <FaBoxOpen className="text-2xl text-gray-400" />
                                                    </div>
                                                )}

                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-semibold text-gray-800 truncate">
                                                        {product.name}
                                                    </h3>

                                                    <p className="text-sm text-gray-500 mt-1">
                                                        ₹{formatPrice(product.price)} × {item.quantity}
                                                    </p>
                                                </div>

                                                <p className="font-bold text-gray-800 whitespace-nowrap">
                                                    ₹{formatPrice(
                                                        Number(product.price || 0) *
                                                        Number(item.quantity || 0)
                                                    )}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Footer */}
                                <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row justify-between gap-4">

                                    <div>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                                            Payment Method
                                        </p>

                                        <p className="font-semibold text-gray-800 mt-1">
                                            {order.paymentMethod || "N/A"}
                                        </p>
                                    </div>

                                    <div className="sm:text-right">
                                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                                            Your Products Total
                                        </p>

                                        <p className="text-2xl font-bold text-green-700 mt-1">
                                            ₹{formatPrice(order.farmerTotal)}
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
