"use client";
import { useState } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaLock, FaEye, FaEyeSlash, FaGoogle, FaFacebookF, FaUser } from "react-icons/fa";
import { IoMdPhonePortrait } from "react-icons/io";
import axios from "axios";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { app } from "@/app/config/fireBaseConfig";
import { useDispatch, useSelector } from "react-redux";
import { userData } from "@/app/redux/slice/userSlice";



export default function LoginForm() {
const userLogin =  useSelector((state)=> state.myUser.user);
const dispatcher = useDispatch();
  const provider = new GoogleAuthProvider();
  const auth = getAuth(app);

  

    const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    otp: "",
  });

  let apiBaseurl = process.env.NEXT_PUBLIC_API_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, password } = formData;

    if (!name || !email || !phone || !password) {
      Swal.fire({
        icon: "warning",
        title: "Please fill all fields",
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    try {
      setLoading(true);
     
      const res = await axios.post(`${apiBaseurl}/user/sendotp`, { email });

      if (res.data.status === 1) {
        Swal.fire({
          icon: "success",
          title: "OTP sent successfully!",
          text: "Check your email inbox.",
          timer: 2000,
          showConfirmButton: false,
        });
        setOtpSent(true);
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed to send OTP",
          text: res.data.msg || "Something went wrong",
        });
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Could not send OTP. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  
  const createUser = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(`${apiBaseurl}/user/createuser`, formData);

    if (res.data.status == 1) {
      // ✅ Step 1: User created successfully, now show OTP form
      Swal.fire({
        icon: "success",
        title: "OTP Verified Successfully!",
        text: "User account created.",
        timer: 2000,
        showConfirmButton: false,
      });
      
   router.push("/thankyou");
      
    } else {
    
      Swal.fire({
        icon: "error",
        title: "Failed to create account",
        text: res.data.msg || "Something went wrong. Please try again.",
      });
    }
  } catch (error) {
    console.error("Error in createUser:", error);
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Server error. Please try again later.",
    });
  }
};


// let googleLogin = async()=>{


// await signInWithPopup(auth, provider)
//   .then((result) => {
//     // This gives you a Google Access Token. You can use it to access the Google API.
//     const credential = GoogleAuthProvider.credentialFromResult(result);
//     const token = credential.accessToken;
//     // The signed-in user info.
//     const user = result.user;
//     console.log( user);
//     const userData = {
//       name: user.displayName,
//       email: user.email,
     
//       uid: user.uid
     
//     };

//     // Send user data to backend
//     const response = await axios.post(`${apiBaseurl}/user/googleloginuser`, userData);
//     // IdP data available using getAdditionalUserInfo(result)
//     // ...
//   }).catch((error) => {
//     // Handle Errors here.
//     const errorCode = error.code;
//     const errorMessage = error.message;
//     // The email of the user's account used.
//     const email = error.customData.email;
//     // The AuthCredential type that was used.
//     const credential = GoogleAuthProvider.credentialFromError(error);
//     // ...
//   });








// }

const googleLogin = async () => {
  try {
    // 1️⃣ Sign in with Google popup
    const result = await signInWithPopup(auth, provider);

    // 2️⃣ Get credential and user info from Google
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const user = result.user;

    // 3️⃣ Prepare user data to send to your backend
    const getuserData = {
      name: user.displayName,
      email: user.email,
      uid: user.uid,
    };

    // 4️⃣ Send data to your backend API
    const response = await axios.post(`${apiBaseurl}/user/googleloginuser`, getuserData);

    // 5️⃣ Check backend response
    if (response.data.status === 1) {
      // ✅ Extract user data correctly (based on your backend response)
      const Obj = {
        id: response.data.user._id,
        name: response.data.user.name,
        email: response.data.user.email,
      };

      // // ✅ Dispatch Redux action (make sure 'setUserData' is imported)
      dispatcher(userData(Obj));

      // ✅ Show success message
      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: "Welcome back!",
        timer: 2000,
        showConfirmButton: false,
      });

      // ✅ Redirect to home page
      router.push("/");
    } else {
      // ❌ Backend returned failure
      Swal.fire({
        icon: "error",
        title: "Failed to create account",
        text: response.data.msg || "Something went wrong. Please try again.",
      });
    }

  } catch (error) {
    // ❌ Handle unexpected errors (like undefined variables, network errors, etc.)
    console.error("Error in Google login:", error);

    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Server error. Please try again later.",
    });
  }
};















  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#f8efe6] via-[#f3d8b6] to-[#eac195]">
      {otpSent ? (
        // ✅ OTP FORM
        <div className="bg-[#1b1b1b] w-[350px] rounded-3xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-semibold mb-1 text-white">OTP Verification</h2>
          <p className="text-gray-300 mb-6">
            Enter the 4-digit OTP sent to your email
          </p>

          <form onSubmit={createUser}>
            <div className="flex justify-center gap-4 mb-6">
              <input
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                type="text"
                maxLength="4"
                placeholder="Enter OTP"
                className="text-center text-lg bg-[#2b2b2b] text-gray-200 rounded-lg py-3 px-6 outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            <button
              type="submit"
              
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold tracking-[5px] py-3 rounded-xl shadow-[0_0_20px_#ff4500] transition"
            >
              VERIFY
            </button>

            <button
              type="button"
              onClick={() => setOtpSent(false)}
              className="mt-4 w-full bg-transparent text-gray-400 hover:text-orange-400 text-sm"
            >
              ← Back to Login
            </button>
          </form>
        </div>
      ) : (
        // ✅ LOGIN FORM
        <div className="bg-[#1b1b1b] w-[350px] rounded-3xl shadow-lg p-8 text-center">
          <h2 className="text-2xl text-white font-semibold mb-1">SignUp Form</h2>
          <p className="text-gray-300 mb-6">Welcome Back!</p>

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="relative mb-4">
              <FaUser className="absolute left-4 top-3 text-gray-400 text-lg" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#2b2b2b] text-gray-200 placeholder-gray-500 py-3 pl-10 pr-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            {/* Email */}
            <div className="relative mb-4">
              <MdOutlineEmail className="absolute left-4 top-4 text-gray-400 text-lg" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#2b2b2b] text-gray-200 placeholder-gray-500 py-3 pl-10 pr-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            {/* Phone */}
            <div className="relative mb-4">
              <IoMdPhonePortrait className="absolute left-4 top-3 text-gray-400 text-lg" />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-[#2b2b2b] text-gray-200 placeholder-gray-500 py-3 pl-10 pr-4 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
            </div>

            {/* Password */}
            <div className="relative mb-4">
              <FaLock className="absolute left-4 top-3 text-gray-400 text-lg" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-[#2b2b2b] text-gray-200 placeholder-gray-500 py-3 pl-10 pr-10 rounded-lg outline-none focus:ring-2 focus:ring-orange-500 transition"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-gray-400 cursor-pointer"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* ENTER button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold tracking-[5px] py-3 rounded-xl shadow-[0_0_20px_#ff4500] transition disabled:opacity-50"
            >
              {loading ? "SENDING..." : "ENTER"}
            </button>
          </form>
          <button onClick={googleLogin}
              
              
              className="w-full bg-blue-600 hover:bg-blue-700 mt-3 text-white font-semibold tracking-[5px] py-3 rounded-xl shadow-[0_0_5px] transition disabled:opacity-50"
            >
              LOGIN WITH GOOGLE
            </button>
        </div>
      )}



      
    </div>
  );
}
