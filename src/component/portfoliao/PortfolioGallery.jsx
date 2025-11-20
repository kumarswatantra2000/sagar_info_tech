import React, { useState } from "react";

export default function PortfolioGallery() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const categories = [
    "ALL",
    "Couriers & Logistics Services",
    "Responsive Website",
    "SEO-Websites",
    "eCommerce Website",
    "Wix",
    "WordPress",
  ];

  const projects = [
    {
      id: 1,
      category: "Couriers & Logistics Services",
      title: "GAC Ecommerce",
      img: "https://media.licdn.com/dms/image/v2/D4D10AQGrpik-aTKEog/image-shrink_800/B4DZcajbVTGUAc-/0/1748497184707?e=2147483647&v=beta&t=nEUXSMuUuLLfHmVXcL66EODXETLVRC0CtVGKE-hjm1k",
    },
    {
      id: 2,
      category: "Couriers & Logistics Services",
      title: "EPS",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTN6Wg2nIFq9t8DRs3sr9TJuTH95mpiBm-3IA&s",
    },
    {
      id: 3,
      category: "Couriers & Logistics Services",
      title: "Greatway Logistics",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbe5QNnJaVSi9eGJqg3JGJMCisixf3mM4QQ&s",
    },
    {
      id: 4,
      category: "Responsive Website",
      title: "Gracious Logistics",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbe5QNnJaVSi9eGJqg3JGJMCisixf3mM4QQ&s",
    },
    {
      id: 5,
      category: "eCommerce Website",
      title: "EGC Cargo",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbe5QNnJaVSi9eGJqg3JGJMCisixf3mM4QQ&s",
    },
    {
      id: 6,
      category: "WordPress",
      title: "EZ Move Logistics",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPbe5QNnJaVSi9eGJqg3JGJMCisixf3mM4QQ&s",
    },
  ];

  const filteredProjects =
    selectedCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white py-16 px-6 lg:px-20">
      <h2 className="text-3xl lg:text-4xl font-bold text-center mb-8 text-gray-800">
        Our Portfolio
      </h2>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 font-semibold rounded-md border border-orange-500 transition-all ${
              selectedCategory === cat
                ? "bg-orange-500 text-white"
                : "bg-white text-orange-500 hover:bg-orange-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group relative overflow-hidden rounded-lg shadow-lg border border-gray-200 hover:shadow-2xl transition-all"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <h3 className="text-white text-xl font-semibold">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
