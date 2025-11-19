import React, { useEffect, useState } from "react";
import { hero1 } from "../../../assets/images";
import { FaTruck, FaCar, FaBicycle } from "react-icons/fa";
import Layout from "../../../components/layout";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropOffLocation, setDropOffLocation] = useState("");
  const [locationStatus, setLocationStatus] = useState("Fetching location...");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [rentalAge, setRentalAge] = useState(30);
  const [licenseFile, setLicenseFile] = useState(null);
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [showVerificationError, setShowVerificationError] = useState(false);

  useEffect(() => {
    const fetchLocation = async (latitude, longitude) => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
        );
        const data = await response.json();
        setPickupLocation(data.display_name || "Unknown location");
        setLocationStatus("");
      } catch {
        setPickupLocation("Unable to fetch location");
        setLocationStatus("Location fetch failed");
      }
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchLocation(latitude, longitude);
      },
      () => {
        setPickupLocation("Location access denied");
        setLocationStatus("Location access denied");
      }
    );

    // Set default start date and time
    const now = new Date();
    const twoDaysLater = new Date();
    twoDaysLater.setDate(now.getDate() + 2);

    setStartDate(now.toISOString().split("T")[0]);
    setStartTime(now.toTimeString().split(" ")[0].slice(0, 5));
    setEndDate(twoDaysLater.toISOString().split("T")[0]);
  }, []);

  const handleLicenseUpload = (event) => {
    setLicenseFile(event.target.files[0]);
  };

  const handleVerification = (selectedOption) => {
    if (selectedOption === "truck") {
      setVerificationSuccess(true);
      setShowVerificationError(false);
    } else {
      setVerificationSuccess(false);
      setShowVerificationError(true);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-100">
        <section
          className="relative text-white flex justify-center items-center pt-20 md:pt-24 mt-0"
          style={{
            minHeight: "100vh",
            backgroundImage: `url(${hero1})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-70"></div>

          {/* Booking Form */}
          <form
            className="relative z-10 bg-white bg-opacity-10   md:backdrop-blur-none rounded-lg p-6 md:p-8 max-w-lg w-full shadow-2xl mx-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <h1 className="text-center text-2xl md:text-3xl font-bold mb-6 text-gray-100">
              Book Your Truck
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {/* Pickup Location */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Pickup Location
                </label>
                <input
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                  placeholder={locationStatus || "Enter your pickup location"}
                />
              </div>

              {/* Drop-off Location */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Drop-off Location
                </label>
                <input
                  type="text"
                  value={dropOffLocation}
                  onChange={(e) => setDropOffLocation(e.target.value)}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                  placeholder="Enter your drop-off location"
                />
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                />
              </div>

              {/* Start Time */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                />
              </div>

              {/* End Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                />
              </div>

              {/* Rental Age */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Rental Age
                </label>
                <input
                  type="number"
                  min="30"
                  value={rentalAge}
                  onChange={(e) => setRentalAge(e.target.value)}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                />
              </div>

              {/* Driver's License */}
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Driver's License
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLicenseUpload}
                  className="bg-gray-600 text-white rounded-lg shadow-md p-3 w-full"
                />
                {licenseFile && (
                  <p className="mt-2 text-sm text-gray-200">
                    Uploaded: {licenseFile.name}
                  </p>
                )}
              </div>
            </div>

            {/* Human Verification */}
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">
                Verify You're Human: Click the Truck
              </h2>
              <div className="flex justify-center gap-6">
                <button
                  type="button"
                  className="bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition"
                  onClick={() => handleVerification("car")}
                >
                  <FaCar size={40} className="text-gray-600" />
                </button>
                <button
                  type="button"
                  className="bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition"
                  onClick={() => handleVerification("bicycle")}
                >
                  <FaBicycle size={40} className="text-gray-600" />
                </button>
                <button
                  type="button"
                  className="bg-gray-100 p-4 rounded-lg shadow-md hover:shadow-lg transition"
                  onClick={() => handleVerification("truck")}
                >
                  <FaTruck size={40} className="text-red-700" />
                </button>
              </div>
              {showVerificationError && (
                <p className="text-white mt-4">
                  Oops! Please click the truck to proceed.
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-8 w-full bg-red-700 text-white rounded-lg p-3 font-bold shadow-md hover:bg-red-800 transition"
              disabled={!verificationSuccess}
            >
              Search Trucks
            </button>
          </form>
        </section>

        {/* Popular Truck Models Section */}
        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
              Explore Our Popular Truck Models
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Choose from a variety of trucks tailored to your transportation
              needs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Pickup Truck",
                  description:
                    "Perfect for light transportation and small moves.",
                  price: "$49/day",
                  image: "https://via.placeholder.com/400x200",
                },
                {
                  name: "Box Truck",
                  description:
                    "Ideal for medium-sized deliveries and relocations.",
                  price: "$79/day",
                  image: "https://via.placeholder.com/400x200",
                },
                {
                  name: "Flatbed Truck",
                  description:
                    "Best for transporting heavy and oversized goods.",
                  price: "$99/day",
                  image: "https://via.placeholder.com/400x200",
                },
              ].map((truck, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden"
                >
                  <img
                    src={truck.image}
                    alt={truck.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {truck.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{truck.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold text-red-700">
                        {truck.price}
                      </span>
                      <Link
                        to="/booking"
                        className="bg-red-700 text-white px-4 py-2 rounded-md hover:bg-red-800 transition"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
              Why Choose Our Trucks?
            </h2>
            <p className="text-center text-gray-600 mb-8">
              We offer a wide range of trucks to suit all your transportation
              needs. Here’s why our customers love us.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <FaTruck size={40} className="text-red-700 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Reliable Trucks
                </h3>
                <p className="text-gray-600">
                  Our trucks are well-maintained and come with a guarantee of
                  reliability and performance.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <FaCar size={40} className="text-red-700 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Affordable Rates
                </h3>
                <p className="text-gray-600">
                  We offer competitive pricing for all our truck rental
                  services, with no hidden fees.
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                <FaBicycle size={40} className="text-red-700 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Flexible Rental Periods
                </h3>
                <p className="text-gray-600">
                  Rent a truck for as long as you need, with flexible terms to
                  fit your schedule.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-200">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
              What Our Customers Are Saying
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "John Doe",
                  location: "Los Angeles, CA",
                  review:
                    "The truck was perfect for my move! Great service, would highly recommend.",
                },
                {
                  name: "Jane Smith",
                  location: "San Francisco, CA",
                  review:
                    "Amazing experience! The booking process was easy, and the truck was in excellent condition.",
                },
                {
                  name: "Michael Lee",
                  location: "New York, NY",
                  review:
                    "Affordable prices and friendly customer service. Will definitely use again.",
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className={`bg-white p-6 rounded-lg shadow-md w-full ${
                    index !== 2 ? "border-r-2 border-gray-300" : ""
                  }`}
                >
                  <p className="text-gray-600 mb-4">"{testimonial.review}"</p>
                  <p className="font-semibold text-gray-800">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonial.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🚚",
                  title: "Wide Range of Trucks",
                  description:
                    "We offer a variety of trucks to meet your unique needs, from pickups to flatbeds.",
                },
                {
                  icon: "💰",
                  title: "Affordable Rates",
                  description:
                    "Enjoy competitive pricing with no hidden fees. Get the best value for your money.",
                },
                {
                  icon: "🛠",
                  title: "Well-Maintained Fleet",
                  description:
                    "Our trucks are regularly serviced and maintained to ensure reliability and safety.",
                },
              ].map((feature, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="text-4xl text-red-700 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default LandingPage;
