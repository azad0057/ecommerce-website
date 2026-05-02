"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { redirect, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { userData } from "@/app/redux/slice/userSlice";




export default function LoginContent() {
const [formData, setFormData] = useState({
   
    email: "",
    password: ""
  
  });

  let dispatch = useDispatch();


const userLogin =  useSelector((state)=> state.myUser.user);
// console.log(userLogin);

   const router = useRouter();


  let apiBaseurl = process.env.NEXT_PUBLIC_API_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  

let handleLogin = async(e)=>{
  e.preventDefault();

const { email, password } = formData;

    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Please fill all fields",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }






try {
    const res = await axios.post(`${apiBaseurl}/user/loginuser`, formData);
            
    if (res.data.status == 1) {

       let Obj= {
        _id: res.data.user._id,
        name: res.data.user.name
        
     }

     dispatch(userData({user:Obj, token:res.data.token}))
    

      Swal.fire({
        icon: "success",
        title: "Email Verified Successfully!",
        text: "User account Login.",
        timer: 1000,
        showConfirmButton: false,
      });
    
      setFormData({
   
        email: "",
        password: ""
      });

    } else {
    
      Swal.fire({
        icon: "error",
        title: "Failed to create account",
        text: res.data.msg || "Something went wrong. Please try again.",
      });
    }
  } catch (error) {
    
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Server error. Please try again later.",
    });
  }
};



useEffect(() => {
  if (userLogin) {
    redirect("/my-dashboard");
  }
}, [userLogin]);






  return (
   
<div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

  <div className="relative mx-auto w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
    

    <div className="p-8 md:p-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Login
      </h2>
      <form onSubmit={handleLogin} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Email *
          </label>
          <input
            onChange={handleChange}
            value={formData.email}
            type="email"
            name="email"
            
            className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c49a82] focus:bg-white transition"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Password *
          </label>
          <input
            onChange={handleChange}
            value={formData.password}
            type="password"
            name="password"
          
            className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#c49a82] focus:bg-white transition"/>
        </div>

        <div className="flex justify-end items-center text-sm">
          <a
            href="#"
            className="font-medium text-gray-500 hover:text-[#c49a82] transition"
          >
            Lost your password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-[#c49a82] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#b4846c] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b4846c] transition transform hover:scale-105"
        >
          LOGIN
        </button>
      </form>
    </div>

    {/* Column 2: The Image (Hidden on mobile) */}
    <div className="hidden md:block relative">
      {/* You can add an overlay for text if you want */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50"></div>
      
      <img
        className="absolute inset-0 w-full h-full object-cover"
        // Replace this with your own high-quality image
        src="https://images.unsplash.com/photo-1549638441-b787d2e11f14?auto=format&fit=crop&w=800"
        alt="Login illustration"
      />
    </div>
  </div>
</div>
  );
}

