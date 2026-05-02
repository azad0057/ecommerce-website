"use client";
import React, { useState, useEffect } from "react";

export default function Categories({ getcategoryData, colourData, materialData }) {
  const [selectedCategories, setSelectedCategories] = useState(getcategoryData || {});

  const { categoryData = [], subcategoryData = [] } = selectedCategories;
  let[colour,setColour]=useState(colourData || []);
  let[material,setMaterial]=useState(materialData || []);
  console.log("Colour Data:", colourData);
  console.log("Material Data:", materialData);

 

  // Group subcategories under correct parent
  const getSubcategories = (categoryId) => {
    return subcategoryData.filter(
      (sub) => sub.parentcategoryName?._id === categoryId
    );
  };

  return (
    <section>
      <aside className="bg-white overflow-y-scroll p-2 border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,0.1)]">
        
        {/* Filters Header */}
        <div className="flex justify-between mb-4">
          <span className="font-semibold">FILTERS</span>
          <button className="text-sm text-blue-600 hover:underline">CLEAR ALL</button>
        </div>

        {/* Dynamic Categories */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3">Categories</h2>

          {categoryData.length === 0 && (
            <p className="text-gray-500 text-sm">No categories found.</p>
          )}

          {categoryData.map((cat, index) => (
            <div key={index} className="mb-4">
              <h3 className="font-semibold text-lg">{cat.categoryName}</h3>

              <ul className="ml-3 mt-2 text-gray-700 space-y-1">
                {getSubcategories(cat._id).map((sub, i) => (
                  <li key={i}>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span>{sub.subcategoryName}</span>
                    </label>
                  </li>
                ))}
              </ul>

              <hr className="mt-3" />
            </div>
          ))}
        </div>

<div className="mb-6">
          <h2 className="text-xl font-bold mb-3">Color</h2>

          {colour.length === 0 && (
            <p className="text-gray-500 text-sm">No color found.</p>
          )}

          <ul className="ml-3 mt-2 text-gray-700 space-y-1">
            {colour.map((col, i) => (
              <li key={i}>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>{col.colorName}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-3">Material</h2>

          {material.length === 0 && (
            <p className="text-gray-500 text-sm">No material found.</p>
          )}

          <ul className="ml-3 mt-2 text-gray-700 space-y-1">
            {material.map((mat, i) => (
              <li key={i}>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>{mat.materialName}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>







      </aside>
    </section>
  );
}
