"use client";


import { fetchWishlistItems, handleRemoveFromWishlist } from "@/app/commonFunction/wishlistCommon";
import { fetchWishlistData } from "@/app/redux/slice/wishlistSlice";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function CartTable() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.myUser.token);
  const wishlist = useSelector((state) => state.myWishlist.wishlist);
 

  useEffect(() => {
   fetchWishlistItems(dispatch, token);
  }, [dispatch, token]);




  return (
    <div className="max-w-[1320px] mx-auto px-4 py-6">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 font-semibold">Delete</th>
              <th className="p-3 font-semibold text-center">Image</th>
              <th className="p-3 font-semibold">Product</th>
              <th className="p-3 font-semibold">Price</th>
              <th className="p-3 font-semibold">Stock Status</th>
              <th className="p-3 font-semibold">Add To Cart</th>
            </tr>
          </thead>
          <tbody>
            {wishlist.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No items in wishlist.
                </td>
              </tr>
            ) : (
              wishlist.map((item, index) => (
                <tr key={index} className="border-t whitespace-nowrap">
                  <td onClick={()=>handleRemoveFromWishlist(item.pid, dispatch, token)} className="p-3 text-red-600 text-center cursor-pointer">
                    X
                    
                  </td>
                  <td className="p-3">
                    <div className="flex justify-center items-center">
                      <img
                        src={item.img}
                        alt="Product"
                        className="w-[200px] h-[120px] object-cover rounded"
                      />
                    </div>
                  </td>
                  <td className="p-3">{item.title}</td>
                  <td className="p-3 font-semibold">Rs. {item.price}</td>
                  <td className="p-3 text-red-600">Out Of Stock</td>
                  <td className="p-3">
                    <button className="bg-[#b5896c] text-white px-4 py-2 rounded hover:bg-[#9a735b]">
                      Add To Cart
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="block md:hidden space-y-4">
        {wishlist.length === 0 ? (
          <p className="text-center text-gray-500">No items in wishlist.</p>
        ) : (
          wishlist.map((item) => (
            <div
              key={item._id}
              className="relative border p-4 bg-white rounded-lg shadow-sm"
            >
              <button className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                X
              </button>
              <img
                src={item.img}
                alt={item.productName}
                className="w-full h-[150px] object-cover mb-3 mt-6 rounded"
              />
              <p className="font-semibold text-lg">{item.productName}</p>
              <p className="text-gray-600">Price: Rs. {item.salePrice}</p>
              <p className="text-gray-600 font-bold">Stock Status: Out of Stock</p>
              <div className="mt-6 flex justify-center">
                <button className="w-full bg-[#b5896c] text-white px-4 py-2 rounded hover:bg-[#9a735b]">
                  Add To Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
