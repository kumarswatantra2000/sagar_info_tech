import React from "react";
import worldMap from "../assets/world-travel-map-pins-on-260nw-1274880589.webp"; // Using available image file

const Banner = () => {
  return (
    <section className="py-12 px-6 bg-white text-gray-900">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10">
        <h2 className="text-3xl font-bold mb-4 md:mb-0 text text-center">Global Clientele</h2>
        {/* <h2 className="text-4xl font-bold text-gray-900 mb-3">Our Clients</h2> */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition">
          View All Website Projects →
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Map Section */}
        <div className="relative w-full lg:w-2/3 max-w-4xl">
          <img
            src={worldMap}
            alt="Global map"
            className="w-full rounded-lg"
          />

          {/* Example map markers */}
          <span className="absolute w-5 h-5 bg-purple-600 border-2 border-white rounded-full top-[40%] left-[30%]"></span>
          <span className="absolute w-5 h-5 bg-purple-600 border-2 border-white rounded-full top-[45%] left-[55%]"></span>
          <span className="absolute w-5 h-5 bg-purple-600 border-2 border-white rounded-full top-[65%] left-[80%]"></span>
          <span className="absolute w-5 h-5 bg-purple-600 border-2 border-white rounded-full top-[55%] left-[20%]"></span>
        </div>

        {/* Quote Section */}
        <div className="lg:w-1/3 text-center lg:text-left">
          <h3 className="text-2xl font-bold mb-4">Building Strong Links</h3>
          <blockquote className="text-gray-700 font-mono text-lg leading-relaxed">
            <p>“Our greatest asset is our customer!”</p>
            <p>We simply want to make what customers want.”</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Banner;
