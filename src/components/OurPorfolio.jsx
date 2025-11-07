import React from 'react'
import  { useState } from "react";
import { FaLaptopCode, FaMobileAlt, FaPalette } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "EcoCommerce Platform",
    description: "A sustainable e-commerce platform with modern UI and easy navigation.",
    img: "/path-to-your-image1.png",
    category: "Web Development",
  },
  {
    id: 2,
    title: "HealthTracker Mobile App",
    description: "Cross-platform health monitoring app with real-time analytics.",
    img: "/path-to-your-image2.png",
    category: "Mobile Apps",
  },
  {
    id: 3,
    title: "TechStart Brand Identity",
    description: "Complete brand identity design for a tech startup.",
    img: "/path-to-your-image3.png",
    category: "Design",
  },
    {
    id: 3,
    title: "TechStart Brand Identity",
    description: "Complete brand identity design for a tech startup.",
    img: "/path-to-your-image3.png",
    category: "Design",
  },
    {
    id: 3,
    title: "TechStart Brand Identity",
    description: "Complete brand identity design for a tech startup.",
    img: "/path-to-your-image3.png",
    category: "Design",
  },
    {
    id: 3,
    title: "TechStart Brand Identity",
    description: "Complete brand identity design for a tech startup.",
    img: "/path-to-your-image3.png",
    category: "Design",
  },
   
];

const categories = ["All Projects", "Web Development", "Mobile Apps", "Design"];

function OurPorfolio() {
 const [activeCategory, setActiveCategory] = useState("All Projects");

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 bg-gray-50 text-gray-800">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold">
          Our <span className="text-blue-500">Port</span>
          <span className="text-orange-400">folio</span>
        </h2>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Explore our latest projects and see how we've helped businesses transform their
          digital presence
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
              activeCategory === cat
                ? "bg-gradient-to-r from-blue-500 to-orange-400 text-white shadow-lg"
                : "bg-white border border-gray-300 text-gray-700 hover:shadow-lg"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-3 gap-8 px-4 md:px-0">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurPorfolio
