// src/config/navConfig.js
export const NAV_ITEMS = [
    {
        label: "Home",
        path: "/",
        roles: ["user", "admin"], // Dono ko dikhega
    },
    {
        label: "My Orders",
        path: "/orders",
        roles: ["user"], // Sirf user ko dikhega
    },
    {
        label: "Admin Dashboard",
        path: "/admin/dashboard",
        roles: ["admin"], // Sirf admin ko dikhega
    },
    {
        label: "Manage Users",
        path: "/admin/users",
        roles: ["admin"], // Sirf admin ko dikhega
    },
    {
        label: "Profile",
        path: "/profile",
        roles: ["user", "admin"],
    },
];
