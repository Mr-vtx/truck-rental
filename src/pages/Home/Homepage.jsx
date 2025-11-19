import React, { useState } from "react";
import Layout from "../../components/layout";
import { hero, trc, trc1, trc2 } from "../../assets/images";

const Homepage = () => {
  const [sortOption, setSortOption] = useState("price-low");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [modalTruck, setModalTruck] = useState(null);

  const truckTypes = ["All", "Pickup", "Flatbed", "Box Truck"];
  const truckBrands = ["All", "Ford", "Chevy", "Ram"];

  const trucks = [
    {
      id: 1,
      name: "Ford F-150",
      image: trc,
      price: 100,
      description: "Perfect for small deliveries and errands.",
    },
    {
      id: 2,
      name: "Chevy Silverado",
      image: trc1,
      price: 120,
      description: "Spacious and reliable for heavy-duty work.",
    },
    {
      id: 3,
      name: "Volvo FH 460",
      image: trc2,
      price: 150,
      description:
        "Heavy-duty truck for long-distance hauling. Engine: 460 HP, Euro 5.",
    },
    {
      id: 4,
      name: "Ram 1500",
      image: trc2,
      price: 130,
      description: "Premium comfort and powerful performance.",
    },
  ];

  const handleSort = (option) => {
    setSortOption(option);
  };

  const filteredTrucks = trucks
    .filter(
      (truck) =>
        (selectedType === "All" || truck.type === selectedType) &&
        (selectedBrand === "All" || truck.brand === selectedBrand)
    )
    .sort((a, b) => {
      if (sortOption === "price-low") return a.price - b.price;
      if (sortOption === "price-high") return b.price - a.price;
      if (sortOption === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <Layout>
      {/* Hero Section */}
      <div
        className="relative text-white py-20"
        style={{
          backgroundImage: `url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "55vh",
        }}
      >
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative py-16 px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to TruckRentals</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Browse and rent from our wide range of trucks tailored for your
            needs.
          </p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="container mx-auto px-6 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          {/* Truck Type */}
          <div className="flex items-center space-x-4">
            <label className="text-gray-600 font-medium">Truck Type:</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-4 py-2"
            >
              {truckTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Selection */}
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <label className="text-gray-600 font-medium">Brand:</label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-4 py-2"
            >
              {truckBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content (Filters + Trucks Grid) */}
      <div className="container mx-auto px-6 flex space-x-6">
        {/* Filter Panel (Visible only on desktop) */}
        <div className="hidden md:block w-1/4 bg-gray-100 rounded-lg p-4 shadow-sm">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Filters</h2>
          <p className="text-gray-600">Customize your search...</p>
          {/* Additional filters can be added here */}
        </div>

        {/* Trucks List and Sort */}
        <div className="w-full md:w-3/4">
          {/* Sort Options */}
          <div className="flex justify-end bg-gray-100 p-4 rounded-lg shadow-sm mb-6">
            <label className="text-gray-600 font-medium mr-2">Sort by:</label>
            <select
              value={sortOption}
              onChange={(e) => handleSort(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-4 py-2"
            >
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name</option>
            </select>
          </div>

          {/* Trucks Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrucks.map((truck) => (
              <div
                key={truck.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer"
                onClick={() => setModalTruck(truck)}
              >
                <img
                  src={truck.image}
                  alt={truck.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {truck.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{truck.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-red-500 font-bold text-lg">
                      ${truck.price}/day
                    </span>
                    <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">
                      Rent Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Truck Details Modal */}
      {modalTruck && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
            <button
              onClick={() => setModalTruck(null)}
              className="absolute top-4 right-4 bg-red-500 text-white rounded-full px-2"
            >
              ✕
            </button>
            <img
              src={modalTruck.image}
              alt={modalTruck.name}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">{modalTruck.name}</h2>
            <p className="text-gray-600">{modalTruck.description}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-red-500 font-bold text-lg">
                ${modalTruck.price}/day
              </span>
              <button className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">
                Rent Now
              </button>
            </div>
            <div className="mt-4">
              <h3 className="text-xl font-semibold">Additional Details:</h3>
              <ul className="list-disc pl-6">
                {/* List more details here */}
                <li>Engine Power: {modalTruck.enginePower || "N/A"}</li>
                <li>Dimensions: {modalTruck.dimensions || "N/A"}</li>
                <li>Load Capacity: {modalTruck.loadCapacity || "N/A"}</li>
                {/* Add more details as needed */}
              </ul>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Homepage;
