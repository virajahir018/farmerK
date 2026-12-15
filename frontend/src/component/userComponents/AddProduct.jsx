
import React, { useState } from "react";
import { API } from "../../util/api/userApi";

export default function AddProduct() {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: ""
    });

    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Handle text inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle image selection
    const handleImages = (e) => {
        const selectedImages = Array.from(e.target.files);

        if (selectedImages.length > 10) {
            setError("Maximum 10 images allowed");
            e.target.value = "";
            return;
        }

        setError("");
        setImages(selectedImages);
    };

    // Remove selected image
    const removeImage = (index) => {
        setImages((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    // Submit product
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (images.length === 0) {
            setError("Please select product images");
            return;
        }

        try {
            setLoading(true);

            const data = new FormData();

            data.append("name", formData.name);
            data.append("description", formData.description);
            data.append("price", formData.price);

            images.forEach((image) => {
                data.append("images", image);
            });

            const response = await API.post(
                "/products/add",
                data
            );

            setMessage(response.data.message);

            setFormData({
                name: "",
                description: "",
                price: ""
            });

            setImages([]);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Product upload failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">

            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">

                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                    Add New Product
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Product Name */}
                    <div>
                        <label className="block font-medium mb-2">
                            Product Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter product name"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-medium mb-2">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter product description"
                            rows="4"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block font-medium mb-2">
                            Price
                        </label>

                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Enter price"
                            min="0.01"
                            step="0.01"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            required
                        />
                    </div>

                    {/* Images */}
                    <div>
                        <label className="block font-medium mb-2">
                            Product Images
                        </label>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handleImages}
                            className="w-full border rounded-lg p-3"
                        />

                        <p className="text-sm text-gray-500 mt-1">
                            JPG, PNG, WEBP. Maximum 10 images.
                        </p>
                    </div>

                    {/* Image Preview */}
                    {images.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                            {images.map((image, index) => (
                                <div
                                    key={`${image.name}-${index}`}
                                    className="relative"
                                >
                                    <img
                                        src={URL.createObjectURL(image)}
                                        alt={image.name}
                                        className="w-full h-28 object-cover rounded-lg"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-7 h-7"
                                    >
                                        ×
                                    </button>

                                </div>
                            ))}

                        </div>
                    )}

                    {/* Success Message */}
                    {message && (
                        <p className="text-green-600 bg-green-50 p-3 rounded-lg">
                            {message}
                        </p>
                    )}

                    {/* Error Message */}
                    {error && (
                        <p className="text-red-600 bg-red-50 p-3 rounded-lg">
                            {error}
                        </p>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg disabled:bg-gray-400"
                    >
                        {loading ? "Uploading..." : "Add Product"}
                    </button>

                </form>
            </div>
        </div>
    );
}
