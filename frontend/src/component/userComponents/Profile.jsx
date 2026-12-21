
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaSignOutAlt, FaEdit, FaEllipsisV, FaBox, FaPlus, FaShoppingBag, FaList, FaRegListAlt, FaProductHunt } from 'react-icons/fa';
import {
    FaUser,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaLeaf,
    FaSeedling,
    FaCalendarAlt
} from 'react-icons/fa'
import { logoutUser } from '../../redux/AuthSlice.js.jsx';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const handleSubmit = async () => {
        try {
            await dispatch(logoutUser()).unwrap();
            navigate("/");
        } catch (error) {
            console.log("Logout failed:", error);
        }
    }

    const handleUpdate = () => {
        navigate("/update-User");
    }

    const { user, isLogin, loading } = useSelector((state) => state.auth)

    if (!isLogin) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="bg-white p-10 rounded-2xl shadow-md text-center">
                    <FaUser className="text-5xl text-green-700 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-gray-800">
                        Please Login
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Login to view your profile.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50/80 py-8 px-4 sm:px-6 lg:px-8">

            <div className="max-w-6xl mx-auto space-y-6">

                {/* Profile Header Card */}
                <div className="relative bg-gradient-to-r from-emerald-900 via-green-800 to-emerald-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl">

                    {/* Decorative Background */}
                    <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    </div>

                    <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5">

                        {/* User Details */}
                        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">

                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white/95 text-emerald-800 flex items-center justify-center text-3xl sm:text-4xl shadow-lg ring-4 ring-white/20 shrink-0">
                                <FaUser />
                            </div>

                            <div>
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">

                                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                        {user?.name || "User"}
                                    </h1>

                                    <span className="px-3 py-0.5 text-xs font-semibold uppercase tracking-wider bg-emerald-500/30 border border-emerald-300/30 rounded-full text-emerald-50">
                                        {user?.role || "User"}
                                    </span>

                                </div>

                                {user.role !== "admin" && (
                                    <p className="text-emerald-100/90 text-sm mt-1.5 flex items-center justify-center sm:justify-start gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                                        FarmerK Verified Member
                                    </p>
                                )}
                            </div>

                        </div>

                        {/* Dropdown Menu */}
                        <div className="relative shrink-0">

                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/20 px-4 py-2.5 rounded-xl text-sm font-semibold backdrop-blur-sm active:scale-95 transition cursor-pointer"
                            >
                                <FaRegListAlt />
                            </button>

                            {menuOpen && (
                                <>
                                    {/* Outside Click Backdrop */}
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() => setMenuOpen(false)}
                                    />

                                    {/* Dropdown Items */}
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-20 text-slate-700">

                                        {/* Orders */}
                                        <button
                                            onClick={() => {
                                                setMenuOpen(false);
                                                navigate("/my-orders");
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
                                        >
                                            <FaShoppingBag className="text-emerald-600" />
                                            Your Orders
                                        </button>

                                        {user?.role === "farmer" && (
                                            <button
                                                onClick={() => {
                                                    setMenuOpen(false);
                                                    navigate("/farmer-orders");
                                                }}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
                                            >
                                                <FaShoppingBag className="text-emerald-600" />
                                                Your Product Orders
                                            </button>
                                        )}

                                        {/* Add Product */}
                                        {user?.role === "farmer" && (
                                            <div>
                                                <button
                                                    onClick={() => {
                                                        setMenuOpen(false);
                                                        navigate("/addProduct-User");
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
                                                >
                                                    <FaPlus className="text-emerald-600" />
                                                    Add Product
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setMenuOpen(false);
                                                        navigate("/my-products");
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
                                                >
                                                    <FaEdit className="text-emerald-600" />
                                                    My Products
                                                </button>
                                            </div>
                                        )}

                                        {/* Edit Profile */}
                                        <button
                                            onClick={() => {
                                                setMenuOpen(false);
                                                handleUpdate();
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
                                        >
                                            <FaEdit className="text-emerald-600" />
                                            Edit Profile
                                        </button>

                                        <div className="my-1.5 border-t border-slate-100" />

                                        {/* Logout */}
                                        <button
                                            onClick={() => {
                                                setMenuOpen(false);
                                                handleSubmit();
                                            }}
                                            disabled={loading}
                                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition disabled:opacity-50 cursor-pointer"
                                        >
                                            <FaSignOutAlt />
                                            {loading ? "Logging out..." : "Logout"}
                                        </button>

                                    </div>
                                </>
                            )}

                        </div>

                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Column: Personal Information */}
                    <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200/60 p-6 sm:p-8">

                        <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6 flex items-center gap-2">
                            <FaUser className="text-emerald-600" />
                            Personal Information
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                            {/* Full Name */}
                            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">

                                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                    <FaUser />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                                        Full Name
                                    </p>
                                    <p className="font-semibold text-slate-800 truncate mt-0.5">
                                        {user?.name || "N/A"}
                                    </p>
                                </div>

                            </div>

                            {/* Contact */}
                            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">

                                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                    <FaPhone />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                                        Contact
                                    </p>
                                    <p className="font-semibold text-slate-800 truncate mt-0.5">
                                        {user?.contact || "N/A"}
                                    </p>
                                </div>

                            </div>

                            {/* Email */}
                            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">

                                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                    <FaEnvelope />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                                        Email
                                    </p>
                                    <p className="font-semibold text-slate-800 truncate mt-0.5">
                                        {user?.email || "N/A"}
                                    </p>
                                </div>

                            </div>

                            {/* Last Updated */}
                            <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-slate-50/70 border border-slate-100">

                                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                                    <FaCalendarAlt />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                                        Last Updated
                                    </p>
                                    <p className="font-semibold text-slate-800 mt-0.5">
                                        {user?.updatedAt
                                            ? new Date(user.updatedAt).toLocaleDateString("en-IN")
                                            : "N/A"}
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* About Me */}
                        <div className="mt-7 pt-6 border-t border-slate-100">

                            <h3 className="text-sm font-bold text-slate-700 mb-3">
                                About Me
                            </h3>

                            <p className="text-slate-600 text-sm leading-relaxed">
                                {user?.information || "No information added yet."}
                            </p>

                        </div>

                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">

                        {/* Location Card */}
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 p-6">

                            <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 mb-5 flex items-center gap-2">
                                <FaMapMarkerAlt className="text-emerald-600" />
                                Location Details
                            </h2>

                            <div className="grid grid-cols-2 gap-3">

                                {[
                                    ["City", user?.location?.city],
                                    ["District", user?.location?.district],
                                    ["State", user?.location?.state],
                                    ["Pin Code", user?.location?.pinCode]
                                ].map(([label, value]) => (

                                    <div
                                        key={label}
                                        className="bg-emerald-50 rounded-xl p-3 border border-emerald-100"
                                    >
                                        <p className="text-xs font-medium text-slate-500">
                                            {label}
                                        </p>

                                        <p className="font-bold text-emerald-900 mt-1 break-words text-sm">
                                            {value || "N/A"}
                                        </p>
                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Preferences Card */}
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 p-6">

                            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-5">
                                <FaLeaf className="text-emerald-600" />
                                Preferences
                            </h2>

                            <div className="flex flex-wrap gap-2">

                                {user?.preferences?.length > 0 ? (

                                    user.preferences.map((p, index) => (
                                        <span
                                            key={index}
                                            className="bg-emerald-100 text-emerald-800 px-3 py-2 rounded-full text-xs font-semibold"
                                        >
                                            {p}
                                        </span>
                                    ))

                                ) : (
                                    <p className="text-sm text-slate-500">
                                        No preferences added.
                                    </p>
                                )}

                            </div>

                        </div>

                        {/* Produce Card */}
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 p-6">

                            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-5">
                                <FaSeedling className="text-emerald-600" />
                                Produce
                            </h2>

                            <div className="flex flex-wrap gap-2">

                                {user?.produce?.length > 0 ? (

                                    user.produce.map((pr, index) => (
                                        <span
                                            key={index}
                                            className="bg-yellow-100 text-yellow-800 px-3 py-2 rounded-full text-xs font-semibold"
                                        >
                                            {pr}
                                        </span>
                                    ))

                                ) : (
                                    <p className="text-sm text-slate-500">
                                        No produce added.
                                    </p>
                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    )
}