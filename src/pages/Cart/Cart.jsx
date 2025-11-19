import React, { useState } from "react";
import Layout from "../../components/layout";
import { crt, trc, trc1 } from "../../assets/images";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      truckModel: "New Mercedes-Benz Actros 1848 truck tractor",
      image: trc,
      dailyRate: 450,
      rentalDays: 3,
    },
    {
      id: 2,
      truckModel: "Scania 500S A6x2NB 3150 truck tractor",
      image: trc1,
      dailyRate: 400,
      rentalDays: 2,
    },
  ]);

  // Calculate total
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.dailyRate * item.rentalDays,
    0
  );

  const handleCheckout = (e) => {
    e.preventDefault();
    alert("Checkout complete! Thank you for your order.");
  };

  return (
    <Layout>
      {/* Hero Section */}
      <div
        className="bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${crt})`,
          height: "40vh",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-white h-full flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-4">Your Cart</h1>
          <p className="text-lg max-w-2xl">
            Review your selected trucks and proceed to checkout.
          </p>
        </div>
      </div>

      {/* Cart Section */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Cart Items
            </h2>
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center bg-gray-100 p-4 rounded-lg mb-4 shadow-md"
                >
                  <img
                    src={item.image}
                    alt={item.truckModel}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.truckModel}
                    </h3>
                    <p className="text-gray-600">
                      Daily Rate:{" "}
                      <span className="font-bold">${item.dailyRate}</span>
                    </p>
                    <p className="text-gray-600">
                      Days: <span className="font-bold">{item.rentalDays}</span>
                    </p>
                    <p className="text-gray-800 font-bold">
                      Total: ${item.dailyRate * item.rentalDays}
                    </p>
                  </div>
                  <button
                    className="text-red-500 font-bold hover:text-red-600"
                    onClick={() =>
                      setCartItems(
                        cartItems.filter((cart) => cart.id !== item.id)
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <p className="text-gray-600">Your cart is empty.</p>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Order Summary
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <p>Subtotal</p>
                <p>${totalAmount.toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-gray-600">
                <p>Tax (10%)</p>
                <p>${(totalAmount * 0.1).toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-gray-800 font-bold">
                <p>Total</p>
                <p>${(totalAmount * 1.1).toFixed(2)}</p>
              </div>
            </div>

            {/* Checkout Form */}
            <form className="mt-6" onSubmit={handleCheckout}>
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Billing Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-600">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-600">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-600">Address</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-500 text-white px-4 py-2 rounded-md font-bold hover:bg-red-600 transition"
                >
                  Checkout
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
