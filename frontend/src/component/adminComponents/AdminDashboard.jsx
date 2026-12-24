import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {

    const [data, setData] = useState({
        totalUsers: 0,
        totalFarmers: 0,
        totalProducts: 0,
        totalOrders: 0
    });

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get("/admin/dashboard");
                setData(response.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const stats = [
        {
            title: "Total Users",
            navLink: "/admin/users",
            value: data.totalUsers,
            icon: "👥",
            color: "bg-blue-100 text-blue-700"
        },
        {
            title: "Total Farmers",
            navLink: "/admin/farmers",
            value: data.totalFarmers,
            icon: "🌾",
            color: "bg-green-100 text-green-700"
        },
        {
            title: "Total Products",
            navLink: "/admin/products",
            value: data.totalProducts,
            icon: "📦",
            color: "bg-yellow-100 text-yellow-700"
        },
        {
            title: "Total Orders",
            navLink: "/admin/orders",
            value: data.totalOrders,
            icon: "🛒",
            color: "bg-purple-100 text-purple-700"
        }
    ];

    if (loading) {
        return <div className="p-8 text-center">Loading dashboard...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Admin Dashboard
            </h1>

            <p className="text-gray-500 mb-8">
                Welcome to FarmerK Admin Panel
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {stats.map((item, index) => (
                    <div
                        key={index}
                        onClick={() => navigate(item.navLink)}
                        className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-between"
                    >
                        <div>
                            <p className="text-gray-500 text-sm">
                                {item.title}
                            </p>

                            <h2 className="text-3xl font-bold mt-2">
                                {item.value}
                            </h2>
                        </div>

                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${item.color}`}>
                            {item.icon}
                        </div>
                    </div>
                ))}

            </div>

        </div>
    );
}