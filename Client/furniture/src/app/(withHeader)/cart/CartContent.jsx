"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { useSelector } from "react-redux";
import Swal from "sweetalert2";

export default function Cart() {
  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
  const token = useSelector((store) => store.myUser.token);
  const [viewcart, setviewCart] = useState([]);
  const [updatedQuantities, setUpdatedQuantities] = useState({});

  // 🟢 Fetch Cart Data
  const getfetchCartData = () => {
    axios
      .post(
        `${apiBaseurl}/cart/viewcart`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => res.data)
      .then((finalRes) => {
        setviewCart(finalRes.cartView);
      })
      .catch((err) => {
        console.error("Error fetching cart:", err);
        Swal.fire("Error", "Failed to load cart data", "error");
      });
  };

  useEffect(() => {
    getfetchCartData();
  }, []);

  // 🟢 Handle Quantity Input Change
  const handleQtyInput = (productId, qty) => {
    if (qty < 1) return;
    setUpdatedQuantities((prev) => ({ ...prev, [productId]: qty }));
  };

  // 🟢 Update Cart Quantities
  const handleUpdateCart = async () => {
    try {
      const updates = Object.entries(updatedQuantities);

      if (updates.length === 0) {
        Swal.fire("No changes", "No quantity changes made!", "info");
        return;
      }

      Swal.fire({
        title: "Updating Cart...",
        text: "Please wait while we update your cart.",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      for (const [pid, qty] of updates) {
        await axios.post(
          `${apiBaseurl}/cart/updateqty`,
          { pid, qty },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      Swal.fire("Success", "Cart updated successfully!", "success");
      getfetchCartData();
      setUpdatedQuantities({});
    } catch (error) {
      console.error("Error updating cart:", error);
      Swal.fire("Error", "Failed to update cart. Please try again.", "error");
    }
  };

  // 🟢 Delete Item from Cart
  const handleDelete = async (productId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to remove this item from your cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#000000",
      cancelButtonColor: "#c49a86",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      Swal.fire({
        title: "Deleting...",
        text: "Please wait.",
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading(),
      });

      await axios.post(
        `${apiBaseurl}/cart/delete`,
        { pid: productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Swal.fire("Deleted!", "Item removed from your cart.", "success");
      getfetchCartData();
    } catch (error) {
      console.error("Error deleting item:", error);
      Swal.fire("Error", "Failed to delete item. Please try again.", "error");
    }
  };

  // 🧮 Calculate Cart Total
  const totalAmount = viewcart.reduce(
    (total, item) => total + item.productPrice * item.productQty,
    0
  );

  return (
    <div className="max-w-[1320px] mx-auto px-4 py-6 font-bold">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      {/* 🖥️ Desktop Table View */}
      <div className="w-full hidden md:block">
        <table className="w-full border border-gray-300 bg-white">
          <thead className="bg-gray-100 border-b-2 border-[#c49a86]">
            <tr>
              <th className="py-3 px-4">Delete</th>
              <th className="py-3 px-4">Image</th>
              <th className="py-3 px-4">Product</th>
              <th className="py-3 px-4">Price</th>
              <th className="py-3 px-4">Quantity</th>
              <th className="py-3 px-4">Total</th>
            </tr>
          </thead>
          <tbody>
            {viewcart.length >= 1 ? (
              viewcart.map((item) => (
                <tr
                  key={item.productId}
                  className="border-b border-gray-300 text-center"
                >
                  <td className="py-3 px-4">
                    <button
                      onClick={() => handleDelete(item.productId)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex justify-center items-center">
                      <img
                        src={item.productImg}
                        alt={item.title}
                        className="w-[120px] h-[80px] object-cover rounded"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4">{item.title}</td>
                  <td className="py-3 px-4">Rs.{item.productPrice}</td>
                  <td className="py-3 px-4">
                    <input
                      type="number"
                      min="1"
                      value={updatedQuantities[item.productId] ?? item.productQty}
                      onChange={(e) =>
                        handleQtyInput(item.productId, parseInt(e.target.value, 10))
                      }
                      className="border border-gray-400 w-16 text-center rounded"
                    />
                  </td>
                  <td className="py-3 px-4">
                    Rs.
                    {(item.productPrice *
                      (updatedQuantities[item.productId] ?? item.productQty)).toFixed(2)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-6">
                  Cart is Empty
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 📱 Mobile Card Layout */}
      <div className="block md:hidden space-y-4">
        {viewcart.length >= 1 ? (
          viewcart.map((item) => (
            <div
              key={item.productId}
              className="relative border p-4 bg-white rounded-lg shadow-sm"
            >
              <button
                onClick={() => handleDelete(item.productId)}
                className="absolute top-2 right-2 text-red-500 hover:text-red-700"
              >
                <FaTrash />
              </button>
              <img
                src={item.productImg}
                alt={item.title}
                className="w-full h-[150px] object-cover mb-3 mt-6 rounded"
              />
              <p className="font-semibold text-lg">{item.title}</p>
              <p className="text-gray-600">Price: Rs.{item.productPrice}</p>

              <div className="flex justify-between items-center mt-2">
                <input
                  type="number"
                  min="1"
                  value={updatedQuantities[item.productId] ?? item.productQty}
                  onChange={(e) =>
                    handleQtyInput(item.productId, parseInt(e.target.value))
                  }
                  className="border border-gray-400 w-16 text-center rounded"
                />
                <p className="font-bold">
                  Rs.
                  {(item.productPrice *
                    (updatedQuantities[item.productId] ?? item.productQty)).toFixed(2)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 font-semibold">Cart is Empty</div>
        )}
      </div>

      {/* 🔄 Update Cart Button */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={handleUpdateCart}
          className="bg-black text-white font-bold py-2 px-6 rounded hover:bg-gray-800"
        >
          UPDATE CART
        </button>
      </div>

      {/* 🧾 Coupon & Cart Total */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {/* Coupon Section */}
        <div className="bg-white p-6 border rounded-lg shadow-sm">
          <h3 className="text-lg font-bold mb-4">Apply Coupon</h3>
          <div className="flex">
            <input
              type="text"
              placeholder="Enter coupon code"
              className="border border-gray-300 p-2 w-full rounded-l-md"
            />
            <button className="bg-black text-white px-4 py-2 rounded-r-md hover:bg-gray-800">
              APPLY
            </button>
          </div>
        </div>

        {/* Cart Total Section */}
        <div className="bg-white p-6 border rounded-lg shadow-sm">
          <h3 className="text-lg font-bold mb-4">Cart Totals</h3>
          <div className="flex justify-between border-b py-2">
            <span className="font-medium">Subtotal</span>
            <span>Rs.{totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span>Discount (-)</span> <span>Rs. 0</span>
          </div>
          <div className="flex justify-between border-b py-2">
            <span className="font-medium">Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between py-2 font-bold">
            <span>Total</span>
            <span>Rs.{totalAmount.toFixed(2)}</span>
          </div>

          <button className="mt-4 w-full bg-[#c49a86] text-white font-bold py-2 rounded hover:bg-[#a67d6c]">
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
}
