"use client"
import { logOut } from '@/app/redux/slice/userSlice';
import Link from 'next/link'
import { redirect } from 'next/navigation';
import React from 'react'
import { useDispatch } from 'react-redux';
import { useRouter } from "next/navigation";
import sweetalert from 'sweetalert2';
import Swal from 'sweetalert2';

export default function LoginDashboard() {
let dispatch = useDispatch();

// const logoutUser = ()=>{
//   sweetalert.fire({
//     title: 'Are you sure?',
//     text: "You want to logout!",
//     icon: 'warning',
//     showCancelButton: true,
//     confirmButtonText: 'Yes, logout!',
//     cancelButtonText: 'No, cancel!'
//   }).then((result) => {
//     if (result.isConfirmed) {
//       dispacher(logOut())
//       redirect('/logout')

//     }
//   })
// }








  const router = useRouter();
 

  const logoutUser = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You want to logout!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, logout!',
      cancelButtonText: 'No, cancel!'
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logOut());
        Swal.fire({
          title: "Logged Out!",
          text: "You have been successfully logged out.",
          icon: "success",
          timer: 1200,
          showConfirmButton: false,
        });

       
        setTimeout(() => {
          router.push("/logout");
        }, 1200);
      }
    });
  };











































  return (
    <section>
      <div className="container mx-auto px-4 py-10">
     
        
        {/* Sidebar */}
        <div className="space-y-2">
          <Link href={'/my-dashboard'} >
            <button className="w-full text-left px-4 py-3 mb-3 rounded font-semibold bg-[#c49a82] text-white">
              My Dashboard
            </button>
          </Link>
          <Link href={'/order'} >
            <button className="w-full text-left px-4 py-3 mb-3  rounded font-semibold bg-black text-white">
              Orders
            </button>
          </Link>
          <Link href={'/address'} >
            <button className="w-full text-left px-4 py-3 mb-3  rounded font-semibold bg-black text-white">
              Addresses
            </button>
          </Link>

          <Link href={'/my-profile'}>
            <button className="w-full text-left px-4 py-3 mb-3  rounded font-semibold bg-black text-white">
              My Profile
            </button>
          </Link>
          <Link href={'/change-password'}>
            <button className="w-full text-left px-4 py-3 mb-3 rounded font-semibold bg-black text-white">
              Change Password
            </button>
          </Link>

          <button  onClick={logoutUser} className="w-full text-left px-4 py-3 mb-3 rounded font-semibold bg-black text-white">
            Logout
          </button>
        </div>

        
     
    </div>
    </section>
  )
}
