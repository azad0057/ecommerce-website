"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchCartData } from "@/app/redux/slice/cartSlice";
import { useRazorpay } from "react-razorpay";

import { redirect } from "next/navigation";

export default function CheckoutPage() {
  let { Razorpay } = useRazorpay();
  const dispatch = useDispatch();

  const [paymentMethod, setPaymentMethod] = useState(0);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    mobile: "",
    billingName: "",
    billingEmail: "",
    billingAddress: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
    orderNotes: "",
  });

  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
  const token = useSelector((store) => store.myUser.token);
  const cartData = useSelector((store) => store.myCart.cart);


  useEffect(() => {
    dispatch(fetchCartData());
  }, [dispatch]);

  const getValueandsetValue = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  const orderAmount = cartData.reduce(
    (t, obj) => (t += Number(obj.productPrice) * Number(obj.productQty)),
    0
  );

  const totQty = cartData.reduce((t, obj) => (t += Number(obj.productQty)), 0);

  const saveOrder = (e) => {
    e.preventDefault();

    const orderObj = {
      orderItems: cartData,
      shippingAddress: shippingAddress,
      paymentMethod: paymentMethod,
      orderAmount: orderAmount,
      orderQty: totQty,
    };

    axios
      .post(`${apiBaseurl}/order/order-save`, orderObj, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((apiRes) => apiRes.data)
      .then((finaldata) => {
        if (paymentMethod == 2) {
           dispatch(fetchCartData());
        redirect('/thankyou')
        } else {
          const RazorpayOrderOptions = {
            key: "rzp_test_WAft3lA6ly3OBc",
            amount: finaldata.amount,
            currency: "INR",
            name: "WsCubeTech",
            description: "WsCubeTech Transaction",
            order_id: finaldata.id,
            handler: (response) => {
              
 axios
      .post(`${apiBaseurl}/order/verify-payment`, response, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((apiRes) => apiRes.data)
      .then((finaldata) => {
        
        
        dispatch(fetchCartData());
        redirect('/thankyou')
      });



            },
            prefill: {
              name: "John Doe",
              email: "john.doe@example.com",
              contact: "9999999999",
            },
            theme: {
              color: "#F37254",
            },
          };

          const razorpayInstance = new Razorpay(RazorpayOrderOptions);
          razorpayInstance.open();
        }
      });
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* ------------------ Billing Details ------------------ */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <h2 className="bg-black text-white px-6 py-3 font-bold text-lg tracking-wide">
              BILLING DETAILS
            </h2>

            <form onSubmit={saveOrder} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Full Name*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="text"
                    name="fullName"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Mobile Number*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="text"
                    name="mobile"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Billing Name*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="text"
                    name="billingName"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    Billing Email*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="email"
                    name="billingEmail"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  Billing Address*
                </label>
                <input
                  onChange={getValueandsetValue}
                  type="text"
                  name="billingAddress"
                  className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="md:col-span-1">
                  <label className="block font-semibold text-gray-700 mb-1">
                    Country*
                  </label>
                  <select
                    onChange={getValueandsetValue}
                    name="country"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  >
                    <option value="">Select Country</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                  </select>
                </div>

                <div className="md:col-span-1">
                  <label className="block font-semibold text-gray-700 mb-1">
                    State*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="text"
                    name="state"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block font-semibold text-gray-700 mb-1">
                    City*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="text"
                    name="city"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>

                <div className="md:col-span-1">
                  <label className="block font-semibold text-gray-700 mb-1">
                    Pincode*
                  </label>
                  <input
                    onChange={getValueandsetValue}
                    type="text"
                    name="pincode"
                    className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  Order Notes
                </label>
                <textarea
                  onChange={getValueandsetValue}
                  name="orderNotes"
                  className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-black focus:outline-none"
                  placeholder="Notes about your order (optional)"
                  rows={3}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-lg font-semibold text-lg hover:bg-gray-900 transition-all shadow-md hover:shadow-lg"
              >
                Place Order
              </button>
            </form>
          </div>

          {/* ------------------ Your Order Section ------------------ */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <h2 className="bg-black text-white px-6 py-3 font-bold text-lg tracking-wide">
              YOUR ORDER
            </h2>

            <div className="p-6 space-y-6">
              {/* Order List */}
              {cartData.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {cartData.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center justify-between p-3 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={ item.productImg}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-lg border border-gray-200"
                        />
                        <div>
                          <p className="font-medium text-gray-800">{item.title}</p>
                          <p className="text-sm text-gray-500">
                            Qty: {item.productQty} × ₹{item.productPrice}
                          </p>
                        </div>
                      </div>
                      <p className="text-right font-semibold text-gray-800">
                        ₹{item.productPrice * item.productQty}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-4">No items in cart</p>
              )}

              {/* Summary */}
              <div className="mt-4 border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-700">
                  <span>Cart Subtotal</span>
                  <span>₹{orderAmount}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Discount</span>
                  <span className="text-green-600">₹0</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-900 border-t border-gray-300 pt-3 text-lg">
                  <span>Order Total</span>
                  <span>₹{orderAmount}</span>
                </div>
              </div>

              {/* Payment Options */}
              <div className="mt-6 border-t pt-4">
                <h3 className="font-semibold mb-3 text-gray-800">
                  Payment Method
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="1"
                      checked={paymentMethod === 1}
                      onChange={() => setPaymentMethod(1)}
                      className="w-5 h-5 text-black accent-black"
                    />
                    <span className="text-gray-700 font-medium">
                      Online Payment
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="2"
                      checked={paymentMethod === 2}
                      onChange={() => setPaymentMethod(2)}
                      className="w-5 h-5 text-black accent-black"
                    />
                    <span className="text-gray-700 font-medium">
                      Cash on Delivery
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
