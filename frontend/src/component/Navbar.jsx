import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaUserAlt } from "react-icons/fa";
import { useSelector } from 'react-redux';

export default function Navbar() {

  const { isLogin } = useSelector((state) => state.auth)

  return (
    <nav className="navbar w-full bg-green-900">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        <div className="text-white text-2xl font-bold">
          <Link to="/">
            FarmK
          </Link>
        </div>

        <ul className="flex items-center gap-6 text-white">

          <li>
            <Link
              to="/"
              className="font-semibold hover:text-green-400 transition duration-200"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="#"
              className=" font-semibold hover:text-green-400 transition duration-200"
            >
              <FaShoppingCart className="text-xl cursor-pointer hover:text-green-400" />

            </Link>
          </li>

          <li>
            <Link
              to={isLogin ? "/profile" : "login"}
              className=" font-semibold hover:text-green-400 transition duration-200"
            >
              <FaUserAlt />
            </Link>
          </li>

        </ul>

      </div>
    </nav>
  )
}
