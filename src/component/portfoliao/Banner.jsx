import React from "react";
import { Check } from "lucide-react"; // for check icons

export default function Banner() {
  return (
    <div className="bg-gradient-to-r from-[#0b0b2a] to-[#34588e] text-white py-20 px-10 flex flex-col lg:flex-row justify-between items-center">
      {/* Left Content */}
      <div className="max-w-2xl space-y-6">
        <h2 className="text-4xl lg:text-5xl font-bold">Our Portfolio</h2>
        <h3 className="text-2xl lg:text-3xl font-semibold text-orange-400">
          Crafting Websites & Solution with Passion
        </h3>

        <ul className="mt-6 space-y-3 text-lg">
          <li className="flex items-center space-x-3">
            <Check className="text-orange-400 w-5 h-5" />
            <span>A creative approach to business</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="text-orange-400 w-5 h-5" />
            <span>Domain diversity</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="text-orange-400 w-5 h-5" />
            <span>Results-oriented work</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="text-orange-400 w-5 h-5" />
            <span>Committed to a better future</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="text-orange-400 w-5 h-5" />
            <span>The best digital experiences</span>
          </li>
        </ul>
      </div>

      {/* Right Side Image */}
      <div className="mt-10 lg:mt-0">
        <img
          src="https://images.unsplash.com/photo-1614624532983-4ce03382d63d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZGVza3RvcCUyMGNvbXB1dGVyfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000"
          alt="Designer working on computer"
          className="w-[400px] lg:w-[500px] h-auto"
        />
      </div>
    </div>
  );
}
