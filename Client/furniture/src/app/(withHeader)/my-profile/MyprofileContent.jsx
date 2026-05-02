
"use client";
import React, { useState, useEffect } from "react";
import LoginDashboard from "../Common/LoginDashboard";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import Swal from "sweetalert2";
import { userData } from "@/app/redux/slice/userSlice";

export default function MyprofileContent() {
  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
 const token = useSelector((store) => store.myUser.token);
  const user = useSelector((store) => store.myUser.user);
  const dispatch = useDispatch();

  const [formValue, setFormValue] = useState({
    profileType: "",
    fullName: "",
    email: "",
    phone: "",
    city: "",
    address: "",
  });

  // ✅ Handle input change
  const getValueOrSetValue = (e) => {
    const { name, value } = e.target;
    setFormValue((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save profile
  const saveProfile = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `${apiBaseurl}/userprofile/updateuserprofile`,
        { ...formValue, id: user._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const finalRes = res.data;
      if (finalRes.status === 1) {
        const profile = finalRes.profile || finalRes.savedProfile;

        const Obj = {
          _id: profile._id || "",
          profileType: profile.profileType || "",
          fullName: profile.fullName || "",
          email: profile.email || "",
          phone: profile.phone || "",
          city: profile.city || "",
          address: profile.address || "",
        };

        dispatch(userData({ user: Obj, token: finalRes.token }));

        Swal.fire({
          icon: "success",
          title: "Profile Updated!",
          text: finalRes.msg || "Your profile has been updated successfully.",
        });

        fetchProfile();
      } else {
        Swal.fire({
          icon: "error",
          title: "Update Failed",
          text: finalRes.msg || "Something went wrong.",
        });
      }
    } catch (err) {
      console.error("Profile Update Error:", err);
      Swal.fire({
        icon: "error",
        title: "API Error",
        text: "Could not connect to update endpoint.",
      });
    }
  };

  // ✅ Fetch existing profile
  const fetchProfile = async () => {
    try {
 
    const id = user?._id;

      if (!id) {
        console.error("User ID missing");
        return;
      }
 
    const res = await axios.post(
      `${apiBaseurl}/userprofile/getuserprofile`,
      { id }, // ✅ Send ID in request body
        {
        headers: { Authorization: `Bearer ${token}` }, // ✅ Token sent properly
        }
      );

      const finalRes = res.data;
      

      if (finalRes.status === 1) {
        const profile = finalRes.profile;
        setFormValue({
          profileType: profile.profileType || "",
          fullName: profile.fullName || "",
          email: profile.email || "",
          phone: profile.phone || "",
          city: profile.city || "",
          address: profile.address || "",
        });
      } else {
        Swal.fire({
          icon: "warning",
          title: "Profile Not Found",
          text: finalRes.msg || "No profile data found.",
        });
      }
    } catch (err) {
      console.error("Fetch Profile Error:", err);
      Swal.fire({
        icon: "error",
        title: "Error Fetching Profile",
        text: "Unable to retrieve profile data.",
      });
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <>
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-[30%_auto] gap-4 mb-5 px-4">
        <LoginDashboard />

        <div className="bg-white p-6 rounded-lg shadow-sm my-10">
          <h2 className="text-2xl font-bold mb-4">My Profile</h2>
          <form onSubmit={saveProfile}>
            <div className="mb-4 flex gap-4">
              <label>
                <input
                  type="radio"
                  name="profileType"
                  value="Mr"
                  checked={formValue.profileType === "Mr"}
                  onChange={getValueOrSetValue}
                />{" "}
                Mr.
              </label>
              <label>
                <input
                  type="radio"
                  name="profileType"
                  value="Mrs"
                  checked={formValue.profileType === "Mrs"}
                  onChange={getValueOrSetValue}
                />{" "}
                Mrs.
              </label>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                onChange={getValueOrSetValue}
                value={formValue.fullName}
                name="fullName"
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                onChange={getValueOrSetValue}
                value={formValue.email}
                name="email"
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                onChange={getValueOrSetValue}
                value={formValue.phone}
                name="phone"
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                type="text"
                onChange={getValueOrSetValue}
                value={formValue.address}
                name="address"
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">
                City
              </label>
              <input
                type="text"
                onChange={getValueOrSetValue}
                value={formValue.city}
                name="city"
                required
                className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="mt-4 bg-blue-600 text-white py-2 px-4 rounded-md"
              >
                Save Address
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}