import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBoxOpen, FaHome, FaSignInAlt, FaSignOutAlt, FaUser, FaShoppingCart } from "react-icons/fa";

export default function Navbar({ isLogin }) {
    return (
        <div className='w-full h-15 bg-green-800        '>
            {/* <aside className="z-20 mx-auto flex w-full shrink-0 items-center border-b border-green-900/10 px-4 py-3 text-white shadow-lg sticky top-0 md:w-[80%] md:px-6 md:py-4">
                <Link to="/" className="mr-4 flex shrink-0 items-center gap-3 md:mr-8">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-xl font-black text-white">
                        F
                    </span>
                    <span className="text-2xl font-bold tracking-tight">FarmerK</span>
                </Link>

                <nav aria-label="Main navigation" className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto md:justify-end md:overflow-visible">
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-white text-green-900 shadow-sm" : "text-green-50 hover:bg-white/10"
                            }`
                        }
                    >
                        <FaHome className="text-lg" />
                        Home
                    </NavLink>

                    <NavLink
                        to="/product-cart"
                        className={({ isActive }) =>
                            `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive
                                ? "bg-white text-green-900 shadow-sm"
                                : "text-green-50 hover:bg-white/10"
                            }`
                        }
                    >
                        <FaShoppingCart className="text-lg" />
                        Cart
                    </NavLink>

                    {isLogin ? (
                        <div className="flex shrink-0 items-center gap-2">
                            <div>
                                <NavLink
                                    to="/profile"
                                    className={({ isActive }) =>
                                        `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-white text-green-900 shadow-sm" : "text-green-50 hover:bg-white/10"
                                        }`
                                    }
                                >
                                    <FaUser className="text-lg" />
                                    Profile
                                </NavLink>
                            </div>

                            <div>
                                <NavLink
                                    to="/logout"
                                    className={({ isActive }) =>
                                        `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-white text-green-900 shadow-sm" : "text-green-50 hover:bg-white/10"
                                        }`
                                    }
                                >
                                    <FaSignOutAlt className="text-lg" />
                                    Logout
                                </NavLink>
                            </div>
                        </div>
                    ) : (
                        <NavLink
                            to="/login"
                            className={({ isActive }) =>
                                `flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${isActive ? "bg-white text-green-900 shadow-sm" : "text-green-50 hover:bg-white/10"
                                }`
                            }
                        >
                            <FaSignInAlt className="text-lg" />
                            Login
                        </NavLink>
                    )}
                </nav>
            </aside > */}
        </div>
    )
}
