import React, { useState } from "react";
import Layout from "../../components/layout";
import { spt } from "../../assets/images";

const ContactSupport = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isFormValid, setIsFormValid] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    const updatedFormData = { ...formData, [id]: value };
    setFormData(updatedFormData);

    const allFieldsFilled =
      updatedFormData.name.trim() &&
      updatedFormData.email.trim() &&
      updatedFormData.message.trim();
    setIsFormValid(allFieldsFilled);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Your message has been sent!");
    setFormData({ name: "", email: "", message: "" });
    setIsFormValid(false);
  };


  return (
    <Layout>
      <div
        className="bg-cover bg-center py-20 text-center"
        style={{
          backgroundImage: `url(${spt})`,
          height: "40vh",
        }}
      >
        <div className="bg-black bg-opacity-50 text-white py-16 px-6">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg max-w-2xl mx-auto">
            We're here to help. Get in touch with us for any inquiries or
            support.
          </p>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-gray-200 py-6">
        <div className="h-96">
          <iframe
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.8354345095!2d-122.41941538468145!3d37.77492927975957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064d9e35f2d%3A0x4d81eb41c0b18b26!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1618033988749890!5m2!1sen!2sus"
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            className="border-0"
          ></iframe>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Get in Touch
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact Form */}
            <form
              className="bg-white p-8 rounded-lg shadow-md"
              onSubmit={handleSubmit}
            >
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-800"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-md text-gray-800 focus:outline-red-500"
                  placeholder="Enter your name"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-800"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-md text-gray-800 focus:outline-red-500"
                  placeholder="Enter your email"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-800"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full mt-2 p-3 border rounded-md text-gray-800 focus:outline-red-500"
                  placeholder="Write your message here"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full py-3 rounded-md font-semibold transition ${
                  isFormValid
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Send Message
              </button>
            </form>

            {/* Contact Details */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800">Contact Info</h3>
              <p className="text-gray-600">
                Feel free to reach out to us using the form or the contact
                details below.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-red-500 text-2xl">📍</span>
                  <p className="text-gray-800">
                    123 Truck Lane, Logistics City, TX 75001
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-red-500 text-2xl">📧</span>
                  <p className="text-gray-800">support@truckrentals.com</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-red-500 text-2xl">📞</span>
                  <p className="text-gray-800">+1 (234) 567-890</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactSupport;
