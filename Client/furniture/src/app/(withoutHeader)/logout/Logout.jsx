"use client"; // ✅ Important if you’re using hooks, events, or browser features

import React from "react";
import { LogOut, LogIn } from "lucide-react";
import Link from "next/link";

 export default function LogoutPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-[#f8efe6] via-[#f3d8b6] to-[#eac195] text-gray-800">
      <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl p-10 max-w-lg w-full text-center border border-[#f1cfa8]">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-[#C09578]/10 rounded-full">
            <LogOut size={60} className="text-[#C09578]" />
          </div>
        </div>

        <h1 className="text-4xl font-extrabold text-[#C09578] mb-3 tracking-tight">
          You’ve Logged Out
        </h1>
        <p className="text-gray-600 mb-8 leading-relaxed">
          Thanks for visiting! You’ve been successfully logged out of your account.  
          Remember, great journeys often begin where comfort ends — so keep exploring, keep growing.
        </p>


 <Link href="/login">
        <button className="flex items-center justify-center gap-2 w-full bg-[#C09578] hover:bg-[#b27e60] text-white py-3 rounded-full text-lg font-semibold shadow-md transition-all duration-300 hover:shadow-lg" >
          <LogIn size={20} />
          
         
             
              
              Go to Login Page
            
          
        </button>
        </Link>
      </div>

      <div className="mt-10 text-center">
        <p className="text-gray-700 text-sm mb-2">Don’t have an account yet?</p>
        <Link
          href="/loginuser"
          className="inline-block bg-white/90 border border-[#C09578] text-[#C09578] hover:bg-[#C09578] hover:text-white px-5 py-2 rounded-full shadow-sm transition-all duration-300"
        >
          Create an Account
        </Link>
      </div>

      <footer className="mt-12 text-gray-500 text-xs">
        MONSATA- All rights reserved.
      </footer>
    </div>
  );
}
