
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaUserAlt, FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { setSearchName } from "../redux/ProductSlice";
import AdminLayout from "./adminComponents/AdminLayout";

export default function Navbar() {

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const userRef = useRef(null);

  const [value, setValue] = useState("");

  function handleSearch(value) {
    setValue(value);

    clearTimeout(userRef.current);

    userRef.current = setTimeout(() => {
      dispatch(setSearchName(value.trim()));
    }, 500);
  }

  useEffect(() => {
    return () => {
      clearTimeout(userRef.current);
    };
  }, []);

  return (
    // <div>
    //   {user?.role === "admin" ? (
    //     <AdminLayout />
    //   ) : (
    <nav className="navbar w-full bg-green-900">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="text-white text-2xl font-bold">
          <Link to="/">FarmerK</Link>
        </div>

        {/* Search */}
        <div className="relative w-full max-w-md">
          <input
            value={value}
            onChange={(e) => handleSearch(e.target.value)}
            type="text"
            placeholder="Search products..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full border border-gray-300 bg-white text-gray-700 outline-none"
          />

          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>

        <ul className="flex items-center gap-6 text-white">

          {/* Cart */}

          {user?.role !== "admin" && (
            <li>
              <Link to="/cart">
                <FaShoppingCart className="text-xl" />
              </Link>
            </li>
          )}

          {/* Profile / Login */}
          <li>
            <Link to={user ? "/profile" : "/login"}>
              <FaUserAlt />
            </Link>
          </li>

        </ul>
      </div>
    </nav>
    // )}

    // </div>

  );
}
