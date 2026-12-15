
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../../redux/AuthSlice.js.jsx";
import { useNavigate } from "react-router-dom";

export default function UpdateUser() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, loading, error } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        role: "user",
        contact: "",
        location: {
            city: "",
            state: "",
            district: "",
            pinCode: ""
        },
        information: "",
        preferences: [],
        produce: []
    });
    const [preferencesInput, setPreferencesInput] = useState("");
    const [produceInput, setProduceInput] = useState("");

    // Existing user data form mein set karna
    useEffect(() => {
        if (user) {
            setFormData({
                role: user.role || "user",
                contact: user.contact || "",

                location: {
                    city: user.location?.city || "",
                    state: user.location?.state || "",
                    district: user.location?.district || "",
                    pinCode: user.location?.pinCode || ""
                },

                information: user.information || "",

                preferences: Array.isArray(user.preferences)
                    ? user.preferences
                    : [],

                produce: Array.isArray(user.produce)
                    ? user.produce
                    : []
            });
            setPreferencesInput(
                Array.isArray(user.preferences) ? user.preferences.join(", ") : ""
            );
            setProduceInput(
                Array.isArray(user.produce) ? user.produce.join(", ") : ""
            );
        }
    }, [user]);


    // Normal input change
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Location input change
    const handleLocationChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,

            location: {
                ...prev.location,
                [name]: value
            }
        }));
    };

    // Submit form
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const profileData = {
                ...formData,
                preferences: preferencesInput
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean),
                produce: produceInput
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean)
            };

            await dispatch(updateProfile(profileData)).unwrap();

            alert("Profile updated successfully!");
            navigate("/profile")

        } catch (error) {

            alert(error || "Something went wrong");

        }
    };


    return (
        <div className="max-w-xl mx-auto p-6">

            <h2 className="text-2xl font-bold mb-6">
                Update Profile
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Role */}
                <div>
                    <label>Role</label>

                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                    >
                        <option value="user">User</option>
                        <option value="farmer">Farmer</option>
                    </select>
                </div>


                {/* Contact */}
                <div>
                    <label>Contact</label>

                    <input
                        type="text"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        placeholder="Enter contact"
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>


                {/* City */}
                <div>
                    <label>City</label>

                    <input
                        type="text"
                        name="city"
                        value={formData.location.city}
                        onChange={handleLocationChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>


                {/* State */}
                <div>
                    <label>State</label>

                    <input
                        type="text"
                        name="state"
                        value={formData.location.state}
                        onChange={handleLocationChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>


                {/* District */}
                <div>
                    <label>District</label>

                    <input
                        type="text"
                        name="district"
                        value={formData.location.district}
                        onChange={handleLocationChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>


                {/* PinCode */}
                <div>
                    <label>Pin Code</label>

                    <input
                        type="text"
                        name="pinCode"
                        value={formData.location.pinCode}
                        onChange={handleLocationChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>


                {/* Information */}
                <div>
                    <label>Information</label>

                    <textarea
                        name="information"
                        value={formData.information}
                        onChange={handleChange}
                        placeholder="About yourself"
                        className="w-full border p-2 rounded"
                    />
                </div>


                {/* Preferences */}
                <div>
                    <label>Preferences</label>

                    <input
                        type="text"
                        value={preferencesInput}
                        onChange={(e) => setPreferencesInput(e.target.value)}
                        placeholder="vegetables, fruits"
                        className="w-full border p-2 rounded"
                    />
                </div>


                {/* Produce */}
                <div>
                    <label>Produce</label>

                    <input
                        type="text"
                        value={produceInput}
                        onChange={(e) => setProduceInput(e.target.value)}
                        placeholder="rice, cotton"
                        className="w-full border p-2 rounded"
                    />
                </div>


                {/* Error */}
                {error && (
                    <p className="text-red-500">
                        {error}
                    </p>
                )}


                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-green-600 text-white px-5 py-2 rounded disabled:opacity-50"
                >
                    {loading ? "Updating..." : "Update Profile"}
                </button>

            </form>

        </div>
    );
}
