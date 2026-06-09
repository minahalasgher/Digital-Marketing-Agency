import React from "react";
import logo from "../assets/logo1.png";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="AgencyPro Logo"
            className="h-12 w-auto"
          />

          <h1 className="text-2xl font-bold text-blue-600">
            AgencyPro
          </h1>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <a
              href="#home"
              className="hover:text-blue-600 transition duration-300"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="hover:text-blue-600 transition duration-300"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#portfolio"
              className="hover:text-blue-600 transition duration-300"
            >
              Portfolio
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-blue-600 transition duration-300"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-blue-600 transition duration-300"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition duration-300">
          Get Started
        </button>

      </div>
    </nav>
  );
}

export default Navbar;