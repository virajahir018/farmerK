
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaSignOutAlt, FaEdit, FaProductHunt, FaBox, FaPlus } from 'react-icons/fa';
import {
    FaUser,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaLeaf,
    FaSeedling,
    FaCalendarAlt
} from 'react-icons/fa'
import { logoutUser } from '../redux/AuthSlice.js.jsx';
import { useNavigate } from 'react-router-dom';

export default function Profile() {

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
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                {/* Profile Header */}
                <div className="bg-green-800 rounded-2xl p-8 text-white shadow-lg mb-8">

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

                        <div className="flex flex-col sm:flex-row items-center gap-5">

                            <div className="w-24 h-24 rounded-full bg-white text-green-800 flex items-center justify-center text-4xl shadow-md">
                                <FaUser />
                            </div>

                            <div className="text-center sm:text-left">
                                <h1 className="text-3xl font-bold">
                                    {user?.name || "User"}
                                </h1>

                                <p className="text-green-100 mt-2 capitalize">
                                    {user?.role || "User"} Account
                                </p>

                                <p className="text-sm text-green-100 mt-1">
                                    FarmerK Member
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={handleUpdate}
                            className="flex items-center gap-2 bg-white text-green-800 px-5 py-2.5 rounded-xl font-semibold hover:bg-green-100 transition"
                        >
                            <FaEdit />
                            Update Profile
                        </button>

                    </div>
                </div>

                {/* Personal Information */}
                <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">

                    <h2 className="text-xl font-bold text-gray-800 border-b pb-4 mb-5">
                        Personal Information
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="flex items-center gap-4">
                            <FaUser className="text-green-700 text-xl" />
                            <div>
                                <p className="text-sm text-gray-500">Full Name</p>
                                <p className="font-semibold text-gray-800">{user?.name || "N/A"}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FaPhone className="text-green-700 text-xl" />
                            <div>
                                <p className="text-sm text-gray-500">Contact</p>
                                <p className="font-semibold text-gray-800">{user?.contact || "N/A"}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FaEnvelope className="text-green-700 text-xl" />
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="font-semibold text-gray-800">{user?.email || "N/A"}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <FaCalendarAlt className="text-green-700 text-xl" />
                            <div>
                                <p className="text-sm text-gray-500">Last Updated</p>
                                <p className="font-semibold text-gray-800">
                                    {user?.updatedAt
                                        ? new Date(user.updatedAt).toLocaleDateString("en-IN")
                                        : "N/A"}
                                </p>
                            </div>
                        </div>

                    </div>

                    <div className="mt-6 pt-5 border-t">
                        <p className="text-sm text-gray-500 mb-2">
                            About Me
                        </p>
                        <p className="text-gray-700">
                            {user?.information || "No information added yet."}
                        </p>
                    </div>

                </div>

                {/* Location */}
                <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">

                    <h2 className="text-xl font-bold text-gray-800 border-b pb-4 mb-5 flex items-center gap-2">
                        <FaMapMarkerAlt className="text-green-700" />
                        Location Details
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">

                        {[
                            ["City", user?.location?.city],
                            ["District", user?.location?.district],
                            ["State", user?.location?.state],
                            ["Pin Code", user?.location?.pinCode]
                        ].map(([label, value]) => (
                            <div key={label} className="bg-green-50 rounded-xl p-4">
                                <p className="text-sm text-gray-500">{label}</p>
                                <p className="font-bold text-green-900 mt-1">
                                    {value || "N/A"}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>

                {/* Preferences */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="bg-white rounded-2xl shadow-sm border p-6">

                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-5">
                            <FaLeaf className="text-green-700" />
                            Preferences
                        </h2>

                        <div className="flex flex-wrap gap-2">
                            {user?.preferences?.length > 0 ? (
                                user.preferences.map((p, index) => (
                                    <span
                                        key={index}
                                        className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold"
                                    >
                                        {p}
                                    </span>
                                ))
                            ) : (
                                <p className="text-gray-500">No preferences added.</p>
                            )}
                        </div>

                    </div>

                    {/* Produce */}
                    <div className="bg-white rounded-2xl shadow-sm border p-6">

                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2 mb-5">
                            <FaSeedling className="text-green-700" />
                            Produce
                        </h2>

                        <div className="flex flex-wrap gap-2">
                            {user?.produce?.length > 0 ? (
                                user.produce.map((pr, index) => (
                                    <span
                                        key={index}
                                        className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold"
                                    >
                                        {pr}
                                    </span>
                                ))
                            ) : (
                                <p className="text-gray-500">No produce added.</p>
                            )}
                        </div>

                    </div>

                </div>

                {/* Product Add */}
                {user?.role === "farmer" && (
                    <div className="flex justify-end mt-6">
                        <button
                            onClick={() => navigate('/addProduct-User')}
                            className="flex items-center gap-2 bg-green-800 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-green-900 transition"
                        >
                            <FaPlus />
                            Add Product
                        </button>
                    </div>
                )}

                {/* Logout Button */}
                <div className="flex justify-end mt-8">
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition disabled:opacity-50"
                    >
                        <FaSignOutAlt />
                        {loading ? "Logging out..." : "Logout"}
                    </button>
                </div>

            </div>
        </div>
    )
}
