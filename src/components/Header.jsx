import React, { useEffect, useState } from "react";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <NavLink
          to="/"
          className={`text-2xl font-bold ${
            isScrolled ? "text-gray-800" : "text-white"
          }`}
        >
          Truck Rental<span className="text-red-700">.</span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          {["Home", "About", "Contact"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={`${
                isScrolled ? "text-gray-800" : "text-white"
              } hover:text-red-700 font-medium transition`}
            >
              {item}
            </NavLink>
          ))}

          {/* Additional Items */}
          <div className="flex items-center space-x-4">
            <NavLink
              to="/cart"
              className={`${
                isScrolled ? "text-gray-800" : "text-white"
              } hover:text-red-700 font-medium flex items-center transition`}
            >
              <FaShoppingCart className="mr-2" />
              Cart
            </NavLink>
            <NavLink
              to="/profile"
              className={`${
                isScrolled ? "text-gray-800" : "text-white"
              } hover:text-red-700 font-medium transition`}
            >
              Profile
            </NavLink>
            <NavLink
              to="/signin"
              className="bg-red-600 text-white px-4 py-1 rounded-md hover:bg-red-700 transition"
            >
              Sign In
            </NavLink>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 text-2xl focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Mobile Navigation */}
        <nav
          className={`fixed top-0 left-0 w-full h-screen bg-white text-gray-800 transform transition-transform md:hidden ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button
            className="absolute top-4 right-4 text-2xl text-gray-800"
            onClick={toggleMobileMenu}
            aria-label="Close mobile menu"
          >
            <FaTimes />
          </button>
          <ul className="flex flex-col items-center justify-center space-y-6 h-full">
            {["Home", "About", "Contact", "Cart", "Profile"].map((item) => (
              <li key={item}>
                <Link
                  to={`/${item.toLowerCase()}`}
                  className="text-xl font-medium hover:text-red-800 transition"
                  onClick={toggleMobileMenu}
                >
                  {item}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/signin"
                className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition"
                onClick={toggleMobileMenu}
              >
                Sign In
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
