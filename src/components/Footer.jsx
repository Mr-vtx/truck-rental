import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="py-8 border-b border-gray-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-2">Stay Updated</h2>
          <p className="text-gray-400 mb-4">
            Subscribe to our newsletter for the latest truck rental updates and
            offers.
          </p>
          <form className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-md w-full sm:w-auto text-gray-800"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Social Media Section */}
      <div className="border-b border-gray-700 py-4">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-center md:text-left mb-4 md:mb-0">
            Get connected with us on social networks:
          </p>
          <div className="flex space-x-4 justify-center md:justify-start">
            <a href="#" className="text-gray-400 hover:text-white">
              <FaFacebook />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Links and Information Section */}
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h6 className="text-lg font-bold mb-4">TruckRentals</h6>
            <p className="text-sm text-gray-400">
              Reliable truck rentals at affordable prices. Plan your journey
              with ease.
            </p>
          </div>

          {/* Services Section */}
          <div>
            <h6 className="text-lg font-bold mb-4">Services</h6>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#!" className="hover:underline">
                  Truck Rentals
                </a>
              </li>
              <li>
                <a href="#!" className="hover:underline">
                  Fleet Management
                </a>
              </li>
              <li>
                <a href="#!" className="hover:underline">
                  Special Offers
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <h6 className="text-lg font-bold mb-4">Quick Links</h6>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#!" className="hover:underline">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#!" className="hover:underline">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#!" className="hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h6 className="text-lg font-bold mb-4">Contact</h6>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <i className="fas fa-home mr-2"></i> New York, NY 10012, US
              </li>
              <li>
                <i className="fas fa-envelope mr-2"></i> info@truckrentals.com
              </li>
              <li>
                <i className="fas fa-phone mr-2"></i> +1 234 567 890
              </li>
              <li>
                <i className="fas fa-print mr-2"></i> +1 234 567 891
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-gray-800 py-4">
        <div className="container mx-auto px-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} TruckRentals. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
