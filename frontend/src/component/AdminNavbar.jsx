// import React, { useEffect, useRef, useState } from 'react'


// import { NAV_ITEMS } from "../config/navConfig";
// import { useDispatch, useSelector } from "react-redux";
// import AdminLayout from "./adminComponents/AdminLayout";
// import { FaShoppingCart, FaUserAlt, FaSearch } from "react-icons/fa";
// // import UserNavbar from "./UserNavbar";
// import { Link } from 'react-router-dom';
// import { setSearchName } from '../redux/ProductSlice';

// export default function AdminNavbar() {
//     const { user, isLogin } = useSelector((state) => state.auth)

//     const userRef = useRef(null);
//     const dispatch = useDispatch();

//     const [value, setValue] = useState("");

//     function handleSearch(value) {

//         setValue(value);

//         clearTimeout(userRef.current);

//         userRef.current = setTimeout(() => {
//             dispatch(setSearchName(value.trim()));
//         }, 500);
//     }

//     useEffect(() => {
//         return () => {
//             clearTimeout(userRef.current);
//         };

//     }, []);
//     return (
//         <nav className="navbar w-full bg-green-900">
//             <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

//                 <div className="text-white text-2xl font-bold">
//                     <Link to="/">
//                         FarmK
//                     </Link>
//                 </div>

//                 {/* Search bar */}

//                 <div className="relative w-full max-w-md">
//                     <input
//                         value={value}
//                         onChange={(e) => handleSearch(e.target.value)}
//                         type="text"
//                         placeholder="Search products..."
//                         className="w-full pl-11 pr-4 py-2.5 rounded-full border border-gray-300 bg-white text-gray-700 outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
//                     />

//                     <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
//                 </div>

//                 <ul className="flex items-center gap-6 text-white">

//                     {user.role === "admin" && (
//                         <li>
//                             <Link
//                                 to="/admin"
//                                 className=" font-semibold hover:text-green-400 transition duration-200"
//                             >
//                                 <h1>Admin Panel</h1>

//                             </Link>
//                         </li>
//                     )}

//                     <li>
//                         <Link
//                             to="/cart"
//                             className=" font-semibold hover:text-green-400 transition duration-200"
//                         >
//                             <FaShoppingCart className="text-xl cursor-pointer hover:text-green-400" />

//                         </Link>
//                     </li>

//                     <li>
//                         <Link
//                             to={isLogin ? "/profile" : "login"}
//                             className=" font-semibold hover:text-green-400 transition duration-200"
//                         >
//                             <FaUserAlt />
//                         </Link>
//                     </li>

//                 </ul>

//             </div>
//         </nav>
//     )
// }
