
    import React from "react";

export default function SortBar() {
  return (
    <div className=" m-w-full flex flex-col sm:flex-row sm:items-center sm:justify-between border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,2)] p-3 rounded-md bg-white mb-6">
      {/* Left Side */}
      <div className="flex items-center gap-2 mb-2 sm:mb-0">
        <span className="text-gray-700 font-medium">Sort By :</span>
        <select
          className="border border-gray-300 rounded px-3 py-1 text-gray-700 focus:outline-none focus:ring focus:ring-gray-200"
        >
          <option>Sort By</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest</option>
        </select>
      </div>

      {/* Right Side */}
      <div className="text-gray-600 text-sm">
        Showing <span className="font-semibold">1–1</span> of{" "}
        <span className="font-semibold">1</span> results
      </div>
    </div>
  );
}


