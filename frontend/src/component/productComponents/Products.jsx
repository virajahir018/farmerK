import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setCategory, setMaxPrice, setPage } from "../../redux/ProductSlice";
import { useNavigate } from "react-router-dom";

export default function Products() {
    // const [price, setPrice] = useState(0);
    // const [category, setCategory] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        products,
        page,
        searchName,
        maxPrice,
        category,
        totalPages,
        totalProduct,
        loading,
        error
    } = useSelector((state) => state.productsData);

    useEffect(() => {

        // console.log("Page:", page);
        // console.log("Search:", searchName);

        const request = dispatch(
            fetchProducts({ page, searchName, maxPrice, category })
        );

        // request.unwrap()
        //     .then((data) => console.log("API DATA:", data))
        //     .catch((err) => console.log("API ERROR:", err));

        return () => {
            request.abort();
        };

    }, [dispatch, page, searchName, maxPrice, category]);


    const handleNext = () => {

        if (page < totalPages) {
            dispatch(setPage(page + 1));
        }

    };

    const handlePrevious = () => {

        if (page > 1) {
            dispatch(setPage(page - 1));
        }

    };

    const categories = ["Fruits", "Vegetables", "Grains", "Pulses", "Spices"];

    const handlePrice = (value) => {
        dispatch(setMaxPrice(value));
    };

    const handleCategory = (item) => {
        dispatch(setCategory(item));
    };

    // console.log("MaxPrice : ", maxPrice)
    // console.log("Page : ", page)

    // console.log("category : ", category)

    return (
        <div className="px-4 py-8">

            <div className="max-w-7xl mx-auto mb-8">
                <h1 className="text-3xl md:text-4xl font-extrabold text-green-900">
                    FarmerK Products
                </h1>
                <p className="text-gray-500 mt-2">
                    Explore fresh products directly from our farmers.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">

                {/* Sidebar */}
                <div className="w-full md:w-72 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">

                    {/* Price Filter */}
                    <div className="mb-8">
                        <h1 className="text-xl font-bold text-gray-800 mb-5">
                            Price Filter
                        </h1>

                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm text-gray-500">Price Range</span>
                            <span className="text-green-700 font-bold">
                                ₹0 - ₹{maxPrice}
                            </span>
                        </div>

                        <input
                            type="range"
                            min="0"
                            max="500"
                            step="10"
                            value={maxPrice}
                            onChange={(e) => handlePrice(Number(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-700"
                        />

                        <div className="flex justify-between text-xs text-gray-400 mt-2">
                            <span>₹0</span>
                            <span>₹500</span>
                        </div>
                    </div>

                    <hr className="border-gray-200 mb-6" />

                    {/* Category Filter */}
                    <div className="mb-8">
                        <h1 className="text-xl font-bold text-gray-800 mb-5">
                            Categories
                        </h1>

                        <div className="space-y-4">
                            {categories.map((item) => (
                                <label
                                    key={item}
                                    className="flex items-center gap-3 cursor-pointer group"
                                >
                                    <input
                                        type="checkbox"
                                        checked={category === item}
                                        onChange={() => handleCategory(item)}
                                        className="w-5 h-5 accent-green-700 cursor-pointer"
                                    />

                                    <span className="text-gray-600 font-medium group-hover:text-green-700 transition">
                                        {item}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Clear Button */}
                    <button
                        onClick={() => {
                            handlePrice(500)
                            // setCategory("")
                        }}
                        className="w-full py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 active:scale-95 transition duration-200 shadow-md"
                    >
                        Clear Filters
                    </button>

                </div>

                {/* Products */}
                <div>
                    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">


                        <div className="max-w-7xl mx-auto">

                            {loading && (
                                <p className="text-center py-10 text-green-700 font-semibold">
                                    Loading products...
                                </p>
                            )}

                            {error && (
                                <p className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-4 mb-5">
                                    {error}
                                </p>
                            )}

                            {!loading && !error && (
                                <>
                                    {products.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                                            {products.map((item) => (
                                                <div
                                                    onClick={() => navigate(`/product/${item._id}`)}
                                                    key={item._id}
                                                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                                >

                                                    {/* Product Image */}
                                                    <div className="h-48 bg-green-50 overflow-hidden">
                                                        {item.images?.[0]?.image ? (
                                                            <img
                                                                src={item.images[0].image}
                                                                alt={item.name}
                                                                className="w-full h-full object-cover hover:scale-105 transition duration-300"
                                                            />
                                                        ) : (
                                                            <div className="h-full flex items-center justify-center text-green-700">
                                                                No Image Available
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Product Details */}
                                                    <div className="p-5">

                                                        <h2 className="text-xl font-bold text-gray-800 mb-2">
                                                            {item.name}
                                                        </h2>

                                                        <p className="text-2xl font-extrabold text-green-700 mb-3">
                                                            ₹{item.price}
                                                        </p>

                                                        <p className="text-sm text-gray-500 border-t pt-3">
                                                            Farmer:
                                                            <span className="font-semibold text-gray-700 ml-1">
                                                                {item.user?.name || "Unknown"}
                                                            </span>
                                                        </p>

                                                        <span className="inline-block mt-4 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                                                            Fresh Product
                                                        </span>

                                                    </div>
                                                </div>
                                            ))}

                                        </div>
                                    ) : (
                                        <div className="bg-white rounded-xl p-10 text-center shadow-sm">
                                            <p className="text-gray-500 text-lg">
                                                No products found.
                                            </p>
                                        </div>
                                    )}
                                </>
                            )}

                            {/* Pagination */}
                            <div className="flex flex-wrap items-center justify-center gap-4 mt-10">

                                <button
                                    onClick={handlePrevious}
                                    disabled={page <= 1 || loading}
                                    className="px-5 py-2.5 rounded-lg bg-green-800 text-white font-semibold hover:bg-green-900 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                                >
                                    ← Previous
                                </button>

                                <span className="text-gray-700 font-semibold">
                                    Page <span className="text-green-800">{page}</span> of {totalPages}
                                </span>

                                <button
                                    onClick={handleNext}
                                    disabled={page >= totalPages || loading}
                                    className="px-5 py-2.5 rounded-lg bg-green-800 text-white font-semibold hover:bg-green-900 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                                >
                                    Next →
                                </button>

                            </div>

                            {/* Total Products */}
                            <p className="text-center mt-5 text-sm text-gray-500">
                                Total Products: <span className="font-bold text-green-800">{totalProduct}</span>
                            </p>

                        </div>
                    </div >
                </div>

            </div>
        </div>


    );
}
