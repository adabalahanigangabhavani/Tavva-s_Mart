'use client';

import { useState } from "react";

export default function Header() {
  const [city, setCity] = useState("Select City");

  return (
    <header className=" shadow-md">
      <div className="bg-headerBg max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          <span className="text-yellow-400">TAVVA'S</span> <span className="text-red-500">Mart</span>
        </h1>

        {/* Search bar */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search all wholesale stocks, beverages, confectionery..."
            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          {/* City selector */}
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="bg-headerBg  rounded-full px-3 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option>Select City</option>
            <option>Delhi</option>
            <option>Mumbai</option>
            <option>Bangalore</option>
          </select>

          {/* Login button */}
          <button className="bg-yellow-400 text-white px-4 py-2 rounded-full hover:bg-yellow-500">
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
