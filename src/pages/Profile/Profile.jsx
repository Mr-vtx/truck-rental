import React, { useState } from "react";
import Layout from "../../components/layout";
import { prf } from "../../assets/images";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("account");

  // Mock data for user details
  const userData = {
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1 234-567-890",
    address: "123 Truck Lane, Logistics City, TX 75001",
  };

  // Mock data for rental history
  const rentalHistory = [
    {
      id: 1,
      truckModel: "Ford F-150",
      rentalDate: "2025-01-15",
      returnDate: "2025-01-18",
      status: "Completed",
    },
    {
      id: 2,
      truckModel: "Chevrolet Silverado",
      rentalDate: "2025-01-10",
      returnDate: "2025-01-12",
      status: "Completed",
    },
    {
      id: 3,
      truckModel: "Ram 1500",
      rentalDate: "2025-01-20",
      returnDate: "2025-01-23",
      status: "Ongoing",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <div
        className="bg-cover bg-center relative"
        style={{
          backgroundImage: `url(${prf})`,
          height: "40vh",
        }}
      >
        {" "}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative text-white h-full flex flex-col items-center justify-center px-6">
          <h1 className="text-4xl font-bold mb-4">My Profile</h1>
          <p className="text-lg max-w-2xl">
            Manage your account and view your rental history.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex justify-center gap-5 mb-8">
          {["account", "orders"].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-3  text-lg font-bold rounded-t-md ${
                activeTab === tab
                  ? "bg-red-500 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "account" ? "Account Details" : "Rental History"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-gray-100 p-8 rounded-b-md shadow-lg">
          {activeTab === "account" ? (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Account Details
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Full Name
                  </h3>
                  <p className="text-gray-600">{userData.name}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Email Address
                  </h3>
                  <p className="text-gray-600">{userData.email}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Phone Number
                  </h3>
                  <p className="text-gray-600">{userData.phone}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Address
                  </h3>
                  <p className="text-gray-600">{userData.address}</p>
                </div>
              </div>
              <button className="bg-red-500 text-white px-6 py-3 rounded-md font-bold hover:bg-red-600 transition mt-8">
                Edit Profile
              </button>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Rental History
              </h2>
              {rentalHistory.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full bg-white rounded-md shadow-lg">
                    <thead>
                      <tr className="bg-gray-200 text-gray-800 text-left">
                        <th className="px-4 py-3">Truck Model</th>
                        <th className="px-4 py-3">Rental Date</th>
                        <th className="px-4 py-3">Return Date</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rentalHistory.map((rental) => (
                        <tr
                          key={rental.id}
                          className="border-t text-gray-600 text-sm"
                        >
                          <td className="px-4 py-3">{rental.truckModel}</td>
                          <td className="px-4 py-3">{rental.rentalDate}</td>
                          <td className="px-4 py-3">{rental.returnDate}</td>
                          <td
                            className={`px-4 py-3 font-bold ${
                              rental.status === "Ongoing"
                                ? "text-red-500"
                                : "text-green-500"
                            }`}
                          >
                            {rental.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-600">No rental history available.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
