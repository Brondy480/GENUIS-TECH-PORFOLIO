import React from "react";
import {
  FaCode,
  FaMobileAlt,
  FaPalette,
  FaCheck,
} from "react-icons/fa";

function OurServices() {
  return (
    <section className="py-20 bg-white text-gray-800">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-extrabold">
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-orange-400">
            Services
          </span>
        </h2>
        <p className="mt-4 text-lg text-gray-500">
          We offer comprehensive digital solutions to help your business thrive in the modern world.
        </p>
      </div>

      {/* Services Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 md:px-16">
        {/* Web Development */}
        <div className="bg-gray-50 rounded-2xl shadow-md p-8 hover:shadow-xl transition">
          <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-orange-400 text-white text-3xl mx-auto">
            <FaCode />
          </div>
          <h3 className="text-2xl font-bold text-center mb-3">Web Development</h3>
          <p className="text-gray-600 text-center mb-6">
            Custom websites and web applications built with modern technologies like React,
            Node.js, and cloud platforms.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> Responsive Design</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> SEO Optimization</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> Performance Focused</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> Scalable Architecture</li>
          </ul>
        </div>

        {/* Mobile App Development */}
        <div className="bg-gray-50 rounded-2xl shadow-md p-8 hover:shadow-xl transition">
          <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-orange-400 text-white text-3xl mx-auto">
            <FaMobileAlt />
          </div>
          <h3 className="text-2xl font-bold text-center mb-3">Mobile App Development</h3>
          <p className="text-gray-600 text-center mb-6">
            Native and cross-platform mobile applications for iOS and Android that
            deliver exceptional user experiences.
          </p>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> iOS & Android</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> Cross-Platform</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> App Store Optimization</li>
            <li className="flex items-center gap-2"><FaCheck className="text-green-500" /> Push Notifications</li>
          </ul>
        </div>

        {/* Graphic & Brand Design (Repeated Example) */}
        {[1, 2, 3, 4].map((_, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-2xl shadow-md p-8 hover:shadow-xl transition"
          >
            <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-blue-500 to-orange-400 text-white text-3xl mx-auto">
              <FaPalette />
            </div>
            <h3 className="text-2xl font-bold text-center mb-3">
              Graphic & Brand Design
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Comprehensive branding solutions including logos, visual identity,
              and marketing materials that make you stand out.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <FaCheck className="text-green-500" /> Logo Design
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-green-500" /> Brand Identity
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-green-500" /> Marketing Materials
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-green-500" /> Print & Digital
              </li>
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurServices;
