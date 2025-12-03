import React from "react";
import { Link } from "react-router-dom";
import Cart from "../cart-sign/cart";
import Sign from "../cart-sign/sign";

function Navbar() {
  return (
      <div>
        {/* ---------- Navbar ---------- */}
        <nav className="flex items-center justify-between px-10 py-3 bg-white shadow-md">
          {/* Left: Logo */}
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg"
            alt="logo"
            className="w-24"
          />

          {/* Center: Search Bar */}
          <div className="relative w-[400px]">
            <img
              src="https://i.pinimg.com/736x/55/85/8d/55858d6becd90d6742682cb76077c8ef.jpg"
              alt="search icon"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 mix-blend-multiply bg-transparent"
            />
            <input
              type="text"
              placeholder="Search for products, Brands and More"
              className="w-full border border-gray-300 rounded-md pl-10 p-1 bg-blue-100 focus:outline-none text-[14px]"
            />
          </div>

          {/* Right: Buttons */}
          <div className="flex items-center gap-6">
            {/* Login Button (Normal) */}
            <div className="relative">
              <img
                src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/profile-52e0dc.svg"
                alt="user icon"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 mix-blend-multiply bg-transparent"
              />
              <button className="pl-10 pr-3 py-1 border border-gray-300 rounded-md bg-blue-200 text-gray-800 font-medium text-sm hover:bg-blue-300">
                Login
              </button>
            </div>



            {/* Router Links */}
            <div className="flex items-center gap-5">
              <Link
                to="/cart"
                className="text-sm font-medium flex items-center gap-1 hover:text-blue-600"
              >
                🛒 Cart
              </Link>
              <Link
                to="/sign"
                className="text-sm font-medium hover:text-blue-600"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </nav>

      </div>
  );
}

export default Navbar;
