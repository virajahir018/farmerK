import React, { useState } from "react";

export default function ProductSidebar() {
  const [maxprice, setMaxPrice] = useState(500);
  const [category, setCategory] = useState("");

  const categories = ["Fruits", "Vegetables", "Grains"];

  const handleCategory = (value) => {
    setCategory((prev) => prev === value ? "" : value);
  };

  return (

    <div className="w-full md:w-72 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">

      {/* Price Filter */}
      <div className="mb-8">
        <h1 className="text-xl font-bold text-gray-800 mb-5">
          Price Filter
        </h1>

        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">Price Range</span>
          <span className="text-green-700 font-bold">
            ₹0 - ₹{maxprice}
          </span>
        </div>

        <input
          type="range"
          min="0"
          maxprice="500"
          step="10"
          value={maxprice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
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
          setMaxPrice(500);
          setCategory("");
        }}
        className="w-full py-3 bg-green-700 text-white font-semibold rounded-xl hover:bg-green-800 active:scale-95 transition duration-200 shadow-md"
      >
        Clear Filters
      </button>

    </div>

  );
}