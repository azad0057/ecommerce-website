"use client"
import React from 'react'
import LoginDashboard from '../Common/LoginDashboard'
import axios from 'axios';
import { useSelector } from 'react-redux';
import Swal from "sweetalert2";





export default function ChangepasswordContent() {


  let apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
let token = useSelector((store)=>store.myUser.token)



   let submitPassword = async (e) => {
  e.preventDefault();

  let Obj = {
    currentPassword: e.target.currentPassword.value,
    newPassword: e.target.newPassword.value,
    confirmPassword: e.target.confirmPassword.value,
  };
 

  // ✅ Basic frontend validation
  if (Obj.newPassword !== Obj.confirmPassword) {
    Swal.fire({
      icon: "warning",
      title: "Password Mismatch",
      text: "New password and confirm password must match!",
    });
    return;
  }

  try {
    let res = await axios.post(`${apiBaseurl}/user/changepassword`, Obj, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
console.log(res.data)
  

    // ✅ Handle backend response
    if (res.data.status === 1) {
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: res.data.msg || "Password changed successfully.",
        confirmButtonColor: "#3085d6",
      });
      e.target.reset();
    } else {
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: res.data.msg || "Password change failed. Please try again.",
        confirmButtonColor: "#d33",
      });
    }
  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text:
        error?.response?.data?.msg ||
        "Something went wrong while changing your password.",
      confirmButtonColor: "#d33",
    });
  }
};


  return (
     <>
        <div className="max-w-[1320] mx-auto grid grid-cols-1 md:grid-cols-[30%_auto] gap-4 mb-5 px-4">
    
          <LoginDashboard />
    
          <div className=" bg-white p-6 rounded-lg shadow-sm my-10">
              <h2 className="text-2xl font-bold mb-4">Change Password</h2>
            <form onSubmit={submitPassword }>
                <div className="mb-4">
                  <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700">Current Password</label>
                  <input type="password"  name="currentPassword" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your current password'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">New Password</label>
                  <input type="password"  name="newPassword" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Enter your new password'/>
                </div>

                <div className="mb-4">
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                  <input type="password"  name="confirmPassword" required className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50" placeholder='Confirm your new password'/>
                </div>

                <div className='text-center'>
                    <button type="submit" className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-md">Change Password</button>
                </div>
            </form>
            </div>
        </div>
        
       
            </>
    
  )
}
