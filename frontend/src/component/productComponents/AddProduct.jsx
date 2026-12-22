
import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";

export default function AddProduct() {

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: ""
    });

    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);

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

        if (selectedImages.length + images.length > 10) {
            setError("Maximum 10 images allowed");
            e.target.value = "";
            return;
        }

        const invalidImage = selectedImages.some(
            (image) =>
                !["image/jpeg", "image/png", "image/webp"].includes(image.type)
        );

        if (invalidImage) {
            setError("Only JPG, PNG and WEBP images are allowed");
            e.target.value = "";
            return;
        }

        setError("");
        setImages((prev) => [...prev, ...selectedImages]);

        // Allow selecting the same file again
        e.target.value = "";
    };

    // Create image previews
    useEffect(() => {
        const urls = images.map((image) =>
            URL.createObjectURL(image)
        );

        setPreviews(urls);

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [images]);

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

        if (images.length > 10) {
            setError("Maximum 10 images allowed");
            return;
        }

        try {
            setLoading(true);

            const data = new FormData();

            data.append("name", formData.name.trim());
            data.append("description", formData.description.trim());
            data.append("price", formData.price);
            data.append("category", formData.category);

            images.forEach((image) => {
                data.append("images", image);
            });

            const response = await API.post("/products/add", data);

            setMessage(
                response.data.message || "Product added successfully!"
            );

            // Reset form
            setFormData({
                name: "",
                description: "",
                price: "",
                category: ""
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

                    {/* Category */}
                    <div>
                        <label className="block font-medium mb-2">
                            Category
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            required
                        >
                            <option value="">
                                Select Category
                            </option>

                            <option value="Fruits">
                                Fruits
                            </option>

                            <option value="Vegetables">
                                Vegetables
                            </option>

                            <option value="Grains">
                                Grains
                            </option>

                            <option value="Pulses">
                                Pulses
                            </option>
                        </select>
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

                        <p className="text-sm text-green-700 mt-1">
                            Selected Images: {images.length}/10
                        </p>
                    </div>

                    {/* Image Preview */}
                    {previews.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

                            {previews.map((url, index) => (
                                <div
                                    key={url}
                                    className="relative"
                                >
                                    <img
                                        src={url}
                                        alt={`Product preview ${index + 1}`}
                                        className="w-full h-28 object-cover rounded-lg"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-7 h-7 hover:bg-red-600"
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
