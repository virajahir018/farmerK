
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyProducts } from "../../redux/ProductSlice";
import { FaBoxOpen, FaEdit, FaLeaf } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function MyProducts() {
    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {
        myProducts,
        totalmyProducts,
        loading,
        error
    } = useSelector((state) => state.productsData);

    useEffect(() => {
        const request = dispatch(fetchMyProducts());

        // request.unwrap()
        //     .then((data) => console.log("App Data : ", data))
        //     .catch((error) => console.log("App error : ", error))
        // console.log();
    }, [dispatch]);

    // console.log(myProducts)

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-green-200 border-t-green-700 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">
                        Loading products...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="bg-red-50 border border-red-200 text-red-600 p-5 rounded-xl text-center">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">

            <div className="max-w-7xl mx-auto">

                {/* Page Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                            <FaLeaf className="text-green-700" />
                            My Products
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Manage all your uploaded farming products.
                        </p>
                    </div>

                    <div className="bg-green-100 border border-green-200 px-5 py-3 rounded-xl">
                        <p className="text-sm text-green-700 font-medium">
                            Total Products
                        </p>
                        <h2 className="text-2xl font-bold text-green-800">
                            {totalmyProducts || 0}
                        </h2>
                    </div>

                </div>

                {/* Product List */}
                {myProducts?.length > 0 ? (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {myProducts.map((product) => (
                            <div
                                key={product._id}
                                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
                            >

                                {/* Product Image */}
                                <div className="h-52 bg-green-50 overflow-hidden flex items-center justify-center">

                                    {product.images[0]?.image ? (
                                        <img
                                            src={product.images[0].image}
                                            alt={product.name}
                                            className="w-full h-full object-cover hover:scale-105 transition duration-500"
                                        />
                                    ) : (
                                        <FaBoxOpen className="text-5xl text-red-600" />
                                    )}

                                    {/* {product} */}

                                </div>

                                {/* Product Details */}

                                <div className="p-5">

                                    <h3 className="text-lg font-bold text-gray-800 truncate">
                                        {product.name}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                                        {product.description || "Fresh farm product"}
                                    </p>

                                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">

                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Product Price
                                            </p>

                                            <p className="text-xl font-bold text-green-700">
                                                ₹{product.price}
                                            </p>
                                        </div>

                                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-full">
                                            Available
                                        </span>

                                    </div>

                                    {/* Edit Button */}
                                    <button
                                        onClick={() => navigate(`/edit-product/${product._id}`)}
                                        className="w-full mt-5 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-xl shadow-sm hover:shadow-md active:scale-95 transition duration-200"
                                    >
                                        <FaEdit size={16} />
                                        Edit Product
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                ) : (

                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm py-16 px-5 text-center">

                        <FaBoxOpen className="text-6xl text-green-300 mx-auto mb-5" />

                        <h2 className="text-xl font-bold text-gray-800">
                            No Products Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            You haven't added any products yet.
                        </p>

                    </div>

                )}

            </div>
        </div>
    );
}
