import React, { useEffect, useState } from "react";
import { API } from "../../util/api/userApi";

export default function ManageProducts() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const response = await API.get("/admin/products");
            setProducts(response.data.products);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/admin/products/${id}`);

            setProducts((prev) =>
                prev.filter((product) => product._id !== id)
            );

            alert("Product deleted successfully");
        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    if (loading) {
        return <p className="text-center p-5">Loading products...</p>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                Manage Products
            </h1>

            <div className="bg-white rounded-xl shadow overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-green-800 text-white">
                        <tr>
                            <th className="p-4">Image</th>
                            <th className="p-4">Product</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Farmer</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id} className="border-b">
                                <td className="p-4">
                                    <img
                                        src={product.images?.[0]?.image}
                                        alt={product.name}
                                        className="w-14 h-14 object-cover rounded-lg"
                                    />
                                </td>

                                <td className="p-4">{product.name}</td>

                                <td className="p-4">₹{product.price}</td>

                                <td className="p-4">
                                    {product.user?.name || "N/A"}
                                </td>

                                <td className="p-4">
                                    <button
                                        onClick={() => handleDelete(product._id)}
                                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {products.length === 0 && (
                            <tr>
                                <td colSpan="5" className="p-5 text-center">
                                    No products found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}