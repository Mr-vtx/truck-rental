import React from "react";
import Layout from "../../components/layout";
import { abt1, abtb, gst, man, mb1, mb2, mb3 } from "../../assets/images";

const About = () => {
  return (
    <Layout>
      <div className="bg-gray-100 text-gray-800">
        <div
          className="bg-cover bg-center text-center"
          style={{
            backgroundImage: `url(${abt1})`,
            height: "50vh",
          }}
        >
          <div className="bg-black bg-opacity-50 text-white flex flex-col justify-center items-center h-full px-6">
            <h1 className="text-4xl font-bold mb-4">About TruckRentals</h1>
            <p className="text-lg max-w-2xl mx-auto">
              Your trusted partner for reliable, affordable, and high-quality
              truck rental services.
            </p>
          </div>
        </div>

        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-6 md:flex md:items-center md:space-x-12">
            <div className="flex-1 mb-8 md:mb-0">
              <img src={abtb} alt="About Us" className="rounded-lg shadow-md" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-6">Who We Are</h2>
              <p className="text-lg text-gray-700 mb-4">
                At TruckRentals, we pride ourselves on delivering exceptional
                truck rental services tailored to meet the diverse needs of our
                customers. Whether you're moving, transporting goods, or
                starting a new project, we’ve got you covered.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our team is committed to providing high-quality trucks that are
                regularly serviced and maintained for maximum reliability and
                safety. We strive to make your experience smooth, affordable,
                and hassle-free.
              </p>
              <p className="text-lg text-gray-700">
                Discover why businesses and individuals choose TruckRentals for
                their transportation needs!
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
            At TruckRentals, our mission is to empower businesses and
            individuals with seamless access to high-performance vehicles,
            ensuring smooth transportation for every journey.
          </p>
        </div>

        <section className="py-16 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-black mb-10">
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
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="text-4xl text-red-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: "Jennifer Alice",
                role: "Founder & CEO",
                image: man,
              },
              {
                name: "Alex Smith",
                role: "Engineer Manager",
                image: mb1,
              },
              {
                name: "Emily Brown",
                role: "Customer Support Lead",
                image: mb3,
              },
              {
                name: "Bobby Avisch",
                role: "Engineer",
                image: mb2,
              },
            ].map((member, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-40 h-40">
                  <img
                    src={member.image}
                    alt={`${member.name}`}
                    className="rounded-full object-cover w-full h-full border-4 border-gray-300 shadow-md"
                  />
                </div>
                <h3 className="text-xl font-bold text-black mt-4">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="bg-cover bg-center py-16 text-center"
          style={{
            backgroundImage: `url(${gst})`,
          }}
        >
          <div className="bg-black bg-opacity-50 text-white py-12 px-6">
            <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg mb-6">
              Discover the convenience of renting a truck with TruckRentals
              today.
            </p>
            <a
              href="/contact"
              className="bg-white text-red-600 px-6 py-3 rounded-md font-bold hover:bg-gray-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
