import React from "react";
import { NavLink } from "react-router-dom";

export default function AdminSidebar() {

    const links = [
        { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
        { name: "Manage Users", path: "/admin/users", icon: "👥" },
        { name: "Manage Farmers", path: "/admin/farmers", icon: "🌾" },
        { name: "Manage Products", path: "/admin/products", icon: "📦" },
        { name: "Manage Orders", path: "/admin/orders", icon: "🛒" }
    ];

    return (
        <aside className="w-64 min-h-screen bg-green-900 text-white p-5">

            <h2 className="text-2xl font-bold mb-10">
                FarmerK Admin
            </h2>

            <nav className="space-y-3">

                {links.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 p-3 rounded-lg transition
                            ${isActive
                                ? "bg-green-600 text-white"
                                : "hover:bg-green-800"
                            }`
                        }
                    >
                        <span>{item.icon}</span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}

            </nav>

        </aside>
    );
}