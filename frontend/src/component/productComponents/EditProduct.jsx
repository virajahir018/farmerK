
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { API } from "../../util/api/userApi";
import { FaLeaf, FaSave, FaArrowLeft } from "react-icons/fa";

export default function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { myProducts = [] } = useSelector(
        (state) => state.productsData
    );

    const product = myProducts.find((item) => item._id === id);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || "",
                description: product.description || "",
                price: product.price ?? "",
                category: product.category || ""
            });
        }
    }, [product]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await API.put(`/products/edit/${id}`, formData);

            alert("Product updated successfully");
            navigate("/my-products");

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to update product");
        } finally {
            setLoading(false);
        }
    };

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-md text-center">
                    <h2 className="text-xl font-bold text-gray-800">
                        Product Not Found
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Product details are not available.
                    </p>
                    <button
                        onClick={() => navigate("/my-products")}
                        className="mt-5 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800"
                    >
                        Back to My Products
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-2xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => navigate("/my-products")}
                    className="flex items-center gap-2 text-green-700 font-semibold hover:text-green-900 mb-6 transition"
                >
                    <FaArrowLeft />
                    Back to My Products
                </button>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">

                    {/* Header */}
                    <div className="bg-green-800 text-white px-6 py-6">
                        <h1 className="text-2xl font-bold flex items-center gap-3">
                            <FaLeaf />
                            Edit Product
                        </h1>
                        <p className="text-green-100 text-sm mt-2">
                            Update your product information.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">

                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Product Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter product name"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter product description"
                                rows="4"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none resize-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Price (₹)
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Enter product price"
                                min="0"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Category
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                            >
                                <option value="">Select Category</option>
                                <option value="Fruits">Fruits</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Grains">Grains</option>
                                <option value="Pulses">Pulses</option>
                                <option value="Spices">Spices</option>
                            </select>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4">

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:bg-green-400 text-white font-semibold py-3 rounded-xl shadow-md transition active:scale-95"
                            >
                                <FaSave />
                                {loading ? "Updating..." : "Update Product"}
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/my-products")}
                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
