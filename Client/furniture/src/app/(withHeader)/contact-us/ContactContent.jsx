"use client";
import React, { useEffect, useState } from "react";
import { FaAddressCard } from "react-icons/fa";
import { FaMobileRetro } from "react-icons/fa6";
import { IoMailSharp } from "react-icons/io5";
import axios from "axios";
import Swal from "sweetalert2";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Phone: "",
    Subject: "",
    Message: "",
  });

  let [companyInfo, setCompanyInfo] = useState([])

  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;

  // ✅ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { Name, Email, Phone, Subject, Message } = formData;

    if (!Name || !Email || !Phone || !Subject || !Message) {
      Swal.fire({
        icon: "warning",
        title: "Please fill all fields",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    try {
  const response = await axios.post(`${apiBaseurl}/contact/addcontact`, formData);
  const finalRes = response.data;

      if (finalRes.status === 1) {
    Swal.fire({
      icon: "success",
      title: finalRes.msg || "Message Sent!",
      showConfirmButton: false,
      timer: 1500,
    });

    setFormData({
      Name: "",
      Email: "",
      Phone: "",
      Subject: "",
      Message: "",
    });

        // ✅ Redirect to thank-you page
        window.location.href = "/thankyou";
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


let companyData = ()=>{

axios.get(`${apiBaseurl}/webcompany/viewwebcompany`)
.then((response)=>{
  let finalRes = response.data;
  if(finalRes.status===1){
    setCompanyInfo(finalRes.companyData)
  }
})
.catch((error)=>{
  console.error("Error fetching company data:", error);




}
)}


useEffect(()=>{
companyData()
},[])







  return (
    <section>
      <div className="max-w-[1320px] grid mx-auto lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 gap-5">
        {/* Contact Info */}
  {companyInfo.map((info, index) => (
  <div key={index} className="px-2">
    <h2 className="text-2xl font-bold border-b border-gray-200 pb-3">Contact Us</h2>

    <div className="flex align-center gap-3 py-3 border-b border-gray-200">
      <span className="text-xl">
        <FaAddressCard />
      </span>
      <p className="text-sm">Address: {info.address}</p>
    </div>

    <div className="flex align-center gap-3 py-3 border-b border-gray-200">
      <span className="text-xl">
        <FaMobileRetro />
      </span>
      <p className="text-sm">{info.phone}</p>
    </div>

    <div className="flex align-center gap-3 py-3 border-b border-gray-200">
      <span className="text-xl">
        <IoMailSharp />
      </span>
      <p className="text-sm">Email: {info.email}</p>
    </div>
  </div>
))}


      

        {/* Contact Form */}
        <div className="px-3">
          <h2 className="text-2xl font-bold">Get in Touch</h2>
          <p className="text-sm pb-6">
            We'd love to hear from you! Please reach out with any questions or feedback.
          </p>

          <form onSubmit={handleSubmit}>
            <label className="text-sm font-semibold">Name</label>
            <input
              onChange={handleChange}
              type="text"
              name="Name"
              value={formData.Name}
              className="w-full border border-gray-300 rounded-md p-2 mt-2 mb-4 focus:border-blue-500"
              placeholder="Enter your name"
              required
            />

            <label className="text-sm font-semibold">Email</label>
            <input
              onChange={handleChange}
              type="email"
              name="Email"
              value={formData.Email}
              className="w-full border border-gray-300 rounded-md p-2 mt-2 mb-4 focus:border-blue-500"
              placeholder="Enter your email"
              required
            />

            <label className="text-sm font-semibold">Phone</label>
            <input
              onChange={handleChange}
              type="tel"
              name="Phone"
              value={formData.Phone}
              className="w-full border border-gray-300 rounded-md p-2 mt-2 mb-4 focus:border-blue-500"
              placeholder="Enter your phone number"
              required
            />

            <label className="text-sm font-semibold">Subject</label>
            <input
              onChange={handleChange}
              type="text"
              name="Subject"
              value={formData.Subject}
              className="w-full border border-gray-300 rounded-md p-2 mt-2 mb-4 focus:border-blue-500"
              placeholder="Enter your subject"
              required
            />

            <label className="text-sm font-semibold">Message</label>
            <textarea
              onChange={handleChange}
              name="Message"
              value={formData.Message}
              className="w-full border border-gray-300 rounded-md p-2 mt-2 mb-4 focus:border-blue-500"
              placeholder="Enter your message"
              required
            ></textarea>

            <button
              type="submit"
              className="bg-blue-500 text-white rounded-md p-2 hover:bg-blue-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <hr className="my-8 border-gray-200" />
    </section>
  );
}
