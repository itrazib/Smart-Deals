import React from "react";
import { Search } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-20 px-4 bg-gradient-to-r from-pink-100 via-white to-purple-100 overflow-hidden">
      {/* Background waves (optional decorative elements) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 w-96 h-96 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-purple-200/30 via-transparent to-transparent blur-3xl"></div>
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-pink-200/30 via-transparent to-transparent blur-3xl"></div>
      </div>

      {/* Heading */}
      <h1 className="relative z-10 text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
        Deal Your{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          Products
        </span>{" "}
        <br />
        In A{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          Smart Way
        </span>{" "}
        !
      </h1>

      {/* Subtitle */}
      <p className="relative z-10 text-gray-600 max-w-xl mx-auto mb-8 text-sm sm:text-base">
        SmartDeals helps you sell, resell, and shop from trusted local sellers —
        all in one place!
      </p>

      {/* Search Bar */}
      <div className="relative z-10 flex items-center w-full max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="search For Products, Categories..."
          className="w-full rounded-full px-5 py-3 shadow-md focus:outline-none text-gray-700"
        />
        <button className="absolute right-1 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full p-3 hover:opacity-90 transition">
          <Search size={20} />
        </button>
      </div>

      {/* Buttons */}
      <div className="relative z-10 flex gap-4">
        <button className="px-6 py-3 rounded-md bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-medium shadow hover:opacity-90 transition">
          Watch All Products
        </button>
        <button className="px-6 py-3 rounded-md border border-purple-600 text-purple-600 font-medium hover:bg-purple-50 transition">
          Post an Product
        </button>
      </div>
    </section>
  );
};

export default Banner;
