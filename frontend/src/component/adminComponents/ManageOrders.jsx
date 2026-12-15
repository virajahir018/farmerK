import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";

export default function ManageOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const response = await API.get("/admin/orders");
            setOrders(response.data.orders);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatus = async (id, status) => {
        try {
            const response = await API.put(`/admin/orders/${id}`, {
                orderStatus: status
            });

            setOrders(prev =>
                prev.map(order =>
                    order._id === id ? response.data.order : order
                )
            );

            alert("Order status updated successfully");

        } catch (error) {
            alert(error.response?.data?.message || "Status update failed");
        }
    };

    if (loading) {
        return <p className="text-center p-5">Loading orders...</p>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Manage Orders
            </h1>

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">
                    <thead className="bg-green-800 text-white">
                        <tr>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Products</th>
                            <th className="p-4">Total</th>
                            <th className="p-4">Payment</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Update Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map(order => (
                            <tr key={order._id} className="border-b">

                                <td className="p-4">
                                    {order.user?.name || "N/A"}
                                    <p className="text-sm text-gray-500">
                                        {order.user?.email}
                                    </p>
                                </td>

                                <td className="p-4">
                                    {order.items.map((item, index) => (
                                        <p key={index}>
                                            {item.name} × {item.quantity}
                                        </p>
                                    ))}
                                </td>

                                <td className="p-4">
                                    ₹{order.totalPrice}
                                </td>

                                <td className="p-4">
                                    {order.paymentMethod}
                                </td>

                                <td className="p-4">
                                    {order.orderStatus}
                                </td>

                                <td className="p-4">
                                    <select
                                        value={order.orderStatus}
                                        onChange={(e) =>
                                            handleStatus(order._id, e.target.value)
                                        }
                                        className="border rounded-lg p-2"
                                    >
                                        <option value="Placed">Placed</option>
                                        <option value="Processing">Processing</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </td>

                            </tr>
                        ))}

                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-5 text-center">
                                    No orders found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

            </div>
        </div>
    );
}