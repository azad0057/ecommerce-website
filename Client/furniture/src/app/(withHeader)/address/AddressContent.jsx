"use client";
import React, { useState, useEffect } from "react";
import LoginDashboard from "../Common/LoginDashboard";
import { useSelector } from "react-redux";
import axios from "axios";
import Swal from "sweetalert2";

export default function BillingShippingPage() {
  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
  const token = useSelector((store) => store.myUser.token);
  const user = useSelector((store) => store.myUser.user);

  // ✅ Billing State
  const [billingData, setBillingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  // ✅ Shipping State
  const [shippingData, setShippingData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  // ✅ Handle Billing Input
  const handleBillingChange = (e) => {
    const { name, value } = e.target;
    setBillingData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle Shipping Input
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save Both Billing & Shipping
  const saveAllData = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `${apiBaseurl}/userprofile/updateuserprofile`,
        {
         id: user._id,
          billing: billingData,
          shipping: shippingData,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const finalRes = res.data;
      if (finalRes.status === 1) {
        Swal.fire({
          icon: "success",
          title: "Addresses Updated!",
          text: finalRes.msg || "Your billing and shipping addresses are saved successfully.",
        });
        fetchAllData();
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: finalRes.msg || "Something went wrong.",
        });
      }
    } catch (err) {
      console.error("Update Error:", err);
      Swal.fire({
        icon: "error",
        title: "API Error",
        text: "Could not connect to update endpoint.",
      });
    }
  };

  // ✅ Fetch Existing Data
  const fetchAllData = async () => {
    try {
      const id = user?._id;
      if (!id) return console.error("User ID missing");

      const res = await axios.post(
        `${apiBaseurl}/userprofile/getuserprofile`,
        { id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const finalRes = res.data;

     if (finalRes.status === 1 && finalRes.profile) {
      const { billing, shipping } = finalRes.profile;
        setBillingData({
          fullName: billing?.fullName || "",
          email: billing?.email || "",
          phone: billing?.phone || "",
          address: billing?.address || "",
          city: billing?.city || "",
          state: billing?.state || "",
          zip: billing?.zip || "",
        });
        setShippingData({
          fullName: shipping?.fullName || "",
          email: shipping?.email || "",
          phone: shipping?.phone || "",
          address: shipping?.address || "",
          city: shipping?.city || "",
          state: shipping?.state || "",
          zip: shipping?.zip || "",
        });
      } else {
        Swal.fire({
          icon: "warning",
          title: "No Address Found",
          text: finalRes.msg || "Please fill in your address details.",
        });
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      Swal.fire({
        icon: "error",
        title: "Error Fetching Data",
        text: "Unable to retrieve address information.",
      });
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);





return (
     <>
        <div className="max-w-[1320] mx-auto grid grid-cols-1 md:grid-cols-[30%_auto] gap-4 mb-5 px-4">
    
          <LoginDashboard />
          <div>
            <form onSubmit={saveAllData}>
            <p className='my-8 text-center'>The following addresses will be used on the checkout page by default.</p>
          <div className='grid md:grid-cols-2 gap-4'>
          <div className=" bg-white p-6 rounded-lg shadow-sm ">
            
              <h2 className="text-2xl font-bold mb-4">Billing Address</h2>
               

                <div className="mb-4">
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" id="fullName"  onChange={handleBillingChange} value={billingData.fullName} name="fullName" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your full name'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" id="email"  onChange={handleBillingChange}   value={billingData.email} name="email" required className="mt-1  p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your email address'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <input type="tel" id="phone"  onChange={handleBillingChange}   value={billingData.phone} name="phone" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your phone number'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                  <input type="text" id="address"  onChange={handleBillingChange}   value={billingData.address} name="address" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your address'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                  <input type="text" id="city"  onChange={handleBillingChange}    value={billingData.city} name="city" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your city'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="zip" className="block text-sm font-medium text-gray-700">ZIP Code</label>
                  <input type="text" id="zip"  onChange={handleBillingChange}   value={billingData.zip} name="zip" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your ZIP code'/>
                </div>

                   
              

             
                
            </div>

              <div className=" bg-white p-6 rounded-lg shadow-sm ">
            
              <h2 className="text-2xl font-bold mb-4">Shipping Address</h2>
              

                <div className="mb-4">
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input type="text" id="fullName"  onChange={handleShippingChange} value={shippingData.fullName} name="fullName" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your full name'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input type="email" id="email"  onChange={handleShippingChange} value={shippingData.email} name="email" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your email address'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <input type="tel" id="phone"  onChange={handleShippingChange} value={shippingData.phone} name="phone" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your phone number'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                  <input type="text" id="address"  onChange={handleShippingChange} value={shippingData.address} name="address" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your address'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                  <input type="text" id="city"  onChange={handleShippingChange} value={shippingData.city} name="city" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your city'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="zip" className="block text-sm font-medium text-gray-700">ZIP Code</label>
                  <input type="text" id="zip"  onChange={handleShippingChange} value={shippingData.zip} name="zip" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your ZIP code'/>
                </div>
                  
                
              

             
                
            </div>
            </div>
 <div className='text-center'>
                    <button type="submit" className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-md">Save Address</button>
                   </div>

</form>

            </div>
            
        </div>
        
       
            </>
    
  )
}
















 