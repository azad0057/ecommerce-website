"use client";

import axios from 'axios';
import React, { useState } from 'react'
import Swal from 'sweetalert2';

export default function Newsletters() {


const [formData, setFormData] = useState({
   
    Email: "",
   
  });

 

  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const {  Email } = formData;

    if (!Email ) {
      Swal.fire({
        icon: "warning",
        title: "Please fill Email field",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    try {
  const response = await axios.post(`${apiBaseurl}/newsletter/addnewletter`, formData);
  const finalRes = response.data;

      if (finalRes.status === 1) {
    Swal.fire({
      icon: "success",
      title: finalRes.msg || "Message Sent!",
      showConfirmButton: false,
      timer: 1500,
    });

    setFormData({
    
      Email: "",
      
    });

        // ✅ Redirect to thank-you page
        
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
          text: finalRes.errMessage || "Something went wrong!",
    });
  }
} catch (error) {
  Swal.fire({
    icon: "error",
    title: "Server Error",
    text: "Please try again later.",
  });
}
  };


  return (
    <section className='border-gray-200 pt-6'>
        

<div id="newsletter-banner"  className="flex flex-col justify-center items-center max-w-full p-4  bg-gray-50 dark:bg-gray-700 dark:border-gray-600 py-15">
    <div className="flex items-center shrink-0 w-full mx-auto sm:w-auto">
        <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center max-w-[1320px] mx-auto">
            <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">Subscribe to our Newsletter</h2>
            <p className="mb-6 text-sm font-normal text-gray-500 dark:text-gray-400">Get E-mail updates about our latest shop and special offers.</p>

            <div className='flex lg:flex-row  md:flex-row sm:flex-col flex-col max-w-[1320px] mx-auto'>

<input type="email" name="Email" value={formData.Email} onChange={handleChange} placeholder="Enter your email" className="bg-white border border-gray-300 text-gray-900 mb-2 md:mb-0 md:me-4 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:w-[300px] md:w-[400px] lg:w-[500px] p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
            <button type="submit" className="text-white bg-[#C09578] hover:bg-[#A76D5D] focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-sm text-sm w-full sm:w-auto px-8 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Subscribe</button>



            </div>
            
        </form>
    </div>
    
</div>

    </section>
  )
}
