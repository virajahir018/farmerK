
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../../util/api/userApi";
import { FaCartPlus } from "react-icons/fa";

export default function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [message, setMessage] = useState("");
    const [quantity, setQuantity] = useState(1);

    const [selectedImage, setSelectedImage] = useState("");

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get(`/products/${id}`);

            const productData = response.data.product;

            setProduct(productData);
            setSelectedImage(
                productData.images?.[0]?.image || ""
            );

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to fetch product"
            );
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.post(`/cart/add/${id}`, { quantity });

            setMessage(response.data.message);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to add product in cart"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading product...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="text-center py-20 text-red-500">
                {error || "Product not found"}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-md p-6">

                <div className="grid md:grid-cols-2 gap-10">

                    {/* Product Images */}
                    <div>

                        <div className="h-80 bg-gray-100 rounded-xl overflow-hidden">
                            {selectedImage && (
                                <img
                                    src={selectedImage}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                />
                            )}
                        </div>

                        <div className="flex gap-3 mt-4 flex-wrap">

                            {product.images?.map((img, index) => (
                                <button
                                    key={img.imageId || index}
                                    onClick={() =>
                                        setSelectedImage(img.image)
                                    }
                                    className={`w-20 h-20 border-2 rounded-lg overflow-hidden ${selectedImage === img.image
                                        ? "border-green-600"
                                        : "border-gray-200"
                                        }`}
                                >
                                    <img
                                        src={img.image}
                                        alt={`${product.name} ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}

                        </div>

                    </div>

                    {/* Product Information */}
                    <div>

                        <p className="text-green-600 font-semibold mb-2">
                            FarmerK Product
                        </p>

                        <h1 className="text-3xl font-bold text-gray-800">
                            {product.name}
                        </h1>

                        <h2 className="text-2xl font-bold text-green-700 mt-5">
                            ₹{product.price}
                        </h2>

                        <div className="mt-6">
                            <h3 className="font-semibold text-lg mb-2">
                                Description
                            </h3>

                            <p className="text-gray-600 leading-7">
                                {product.description}
                            </p>
                        </div>

                        {/* Add to Cart */}
                        <div className="mt-6">

                            <label className="block text-gray-700 font-semibold mb-2">
                                Quantity
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                                className="w-24 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500"
                            />

                            <button
                                onClick={addToCart}
                                disabled={loading || quantity < 1}
                                className="mt-5 w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-xl transition"
                            >
                                <FaCartPlus />

                                {loading ? "Adding..." : "Add to Cart"}
                            </button>

                            {message && (
                                <p className="mt-3 text-sm text-center text-green-700">
                                    {message}
                                </p>
                            )}

                        </div>

                    </div>

                </div>

                {/* Farmer Information */}
                <div className="mt-10 border-t pt-6">

                    <h2 className="text-xl font-bold mb-4">
                        Farmer Information
                    </h2>

                    <div className="bg-green-50 rounded-xl p-5">

                        <h3 className="font-semibold text-lg">
                            {product.user?.name || "Farmer"}
                        </h3>

                        <p className="text-gray-600 mt-2">
                            {product.user?.location?.city || "Location not available"}
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}
