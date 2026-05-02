// import React, { useContext, useEffect, useState } from 'react'

// import { IoCloudUploadOutline } from "react-icons/io5";
// import { MdOutlineEmail } from "react-icons/md";
// import { FaPhoneAlt } from "react-icons/fa";
// import 'sweetalert2/src/sweetalert2.scss'
// import Swal from 'sweetalert2/dist/sweetalert2.js'

// import axios from 'axios';
// import { loginContext } from '../context/MainContext';

// export default function AdminProfile({}) {
//     let funObj = "Admin Profile"
//     let [changeTab, setChangeTab] = useState(1);


//         let [image, setImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)
          
//      let [formValue, setFormValue] = useState({
//       userName: "",
//         email: "",
//         phone: ""
//       });

//     const { id, setId } = useContext(loginContext)
//     let apiBaseUrl = import.meta.env.VITE_APIBASEURL
//     let changePassword = (e) => {
//         e.preventDefault()

//         let formValue = new FormData(e.target)
     
//         axios.put(`${apiBaseUrl}auth/change-password/${id}`, formValue)
//             .then((res) => res.data)
//             .then((finalRes) => {
//                   e.target.reset();
//                  if (finalRes.status == 1) {
                          
//                           Swal.fire({
//                             icon: 'success',
//                             title: 'Password Change Successful',
//                             showConfirmButton: false,
//                             timer: 1500
//                           })
                         
//                         } else {
//                           Swal.fire({
//                             icon: 'error',
//                             title: 'Enter the correct Password',
//                             text: finalRes.msg|| 'Email or Password incorrect!'
//                           })
//                         }
//                       })
//                       .catch(() => {
//                         Swal.fire({
//                           icon: 'error',
//                           title: 'Oops...',
//                           text: 'Server error while Change Password'
//                         })
//                          e.target.reset();
//                       })
                    
//             }
    

//  let getValurorsetvalue = (e) => {
//     let obj={ ...formValue}; 
//     // obj[e.target.name]=e.target.value;
//     // setFormValue(obj);
//     let inputName=e.target.name;
//     let inputValue=e.target.value;
//     obj[inputName]=inputValue;
//     setFormValue(obj);

//   }


// let saveProfile = (e) => {
//         e.preventDefault();

//         let formValue = new FormData(e.target);

//         if (id) {
//   axios
//     .put(`${apiBaseUrl}profile/updateprofile/${id}`, formValue)
//     .then((res) => res.data)
//     .then((finalRes) => {
//       if (finalRes.status === 1) {
//         Swal.fire({
//           icon: "success",
//           title: finalRes.msg,
//           showConfirmButton: false,
//           timer: 1500,
//         });
//         fetchProfile();
//       } else {
//         Swal.fire({
//           icon: "error",
//           title: "Update Failed",
//           text: finalRes.msg || "Something went wrong.",
//         });
//       }
//     });
// }
//     };

// const fetchProfile = () => {
//   if (!id) return;

//   axios.get(`${apiBaseUrl}profile/getprofile/${id}`)
//     .then((res) => {
//       if (res.data.status === 1) {
//         const profile = res.data.profile;
//         setFormValue({
//          userName: profile.userName || "",
//           email: profile.email || "",
//           phone: profile.phone || "",
//         });

//         if (profile.categoryImage) {
//           setImage(`${apiBaseUrl}uploads/profile/${profile.categoryImage}`);
//         }
//       }
//     })
//     .catch((err) => console.error(err));
// };


// useEffect(() => {
//   fetchProfile();
// }, [id]);




//     return (
//         <div className='mx-[20px]'>
//              <div className="p-5 h-screen bg-gray-100">
//       <div className="border-y-2 border-gray-400 font-bold p-4 text-[20px]">
//         <p>Home {funObj}</p>
//       </div>

//       {/* Card Container */}
//       <div className="border border-gray-300 rounded-md mt-4 overflow-hidden">
//         {/* Header */}
//         <div className="bg-gray-100 p-4 border-b border-gray-300">
//           <h2 className="text-2xl font-bold">{funObj}</h2>
//         </div>
         
           
//             <div className='my-[40px]  '>
//                 <div className='grid grid-cols-[30%_auto] gap-[20px]  items-center'>
//                     <div className='bg-white shadow-lg rounded-[8px] w-full'>

//                         <div className='bg-white p-[20px]'>
//                             <div className=''>
//                                 <div className='flex justify-center '>
//                                     <img src='#' className='bg-purple-500 p-[10px] rounded-[50%]'/>
//                                 </div>
//                                 <h3 className='mt-[10px] text-[16px] text-center font-medium '>Admin</h3>
//                             </div>
//                         </div>
//                         <div className='bg-gray-200 p-[20px] rounded-[8px]  '>
//                             <h3 className='text-[16px] font-bold'>Contact Information</h3>
//                             <h4 className='text-[14px] mt-[5px] items-center flex gap-[8px] font-medium'><FaPhoneAlt className='text-[16px]'/>1234567890</h4>
//                             <h4 className='text-[14px] mt-[5px] flex items-center gap-[8px] font-medium'><MdOutlineEmail className='text-[16px]'/>xyz@gmail.com</h4>
//                         </div>

//                     </div>
//                     <div className='w-full p-[30px] rounded-[8px] shadow-lg bg-white '>
//                         <div className='flex gap-[20px] font-bold border-b-2 border-gray-400'>
//                             <h2 className={`hover:text-purple-500 cursor-pointer  ${changeTab == Number(1) ? 'text-purple-500' : ' '}`} onClick={() => setChangeTab(1)}>Edit profle</h2>
//                             <h2 className={`hover:text-purple-500 pb-[15px] cursor-pointer ${changeTab == Number(2) ? 'text-purple-500' : ' '}`} onClick={() => setChangeTab(2)}>Change password</h2>
//                         </div>
//                         <div className='w-[100%]'>
//                             {
//                                 changeTab == Number(1) &&
// <form onSubmit={saveProfile} >
//                                 <div className='grid grid-cols-[30%_auto]  gap-[30px]'>
                                    
//                                     <div className='mt-[10px]'>
//                                         <div className="  w-30%">
//                                             <label className="font-bold mb-2">Category Image</label>  
//              <label
//              htmlFor="file-upload"
//              className="w-60 h-60 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center text-gray-400 cursor-pointer"
//            >
//             <img src={image} alt="" className="w-full h-full object-contain rounded-md" />
//      </label>
     
//            {/* Hidden File Input */}
//          <input
//        onChange={(e) => {
//          if (e.target.files && e.target.files[0]) {
//            // Image Added
//            setImage(URL.createObjectURL(e.target.files[0]));
//            getValurorsetvalue(e);
     
//            Swal.fire({
//              icon: "success",
//              title: "Image Added",
//              text: "Your image has been uploaded successfully.",
//              timer: 2000,
//              showConfirmButton: false,
//            });
//          } else {
//            // ⚠️ No image selected
//            Swal.fire({
//              icon: "warning",
//              title: "Add Image",
//              text: "Please add an image before submitting.",
//              timer: 2000,
//              showConfirmButton: false,
//            });
//            return;
//          }
//        }}
       
//        type="file"
//        id="file-upload"
//        name="categoryImage"
//        className="hidden "
//      />


//       <button 
//          type="button"
//          onClick={() => {
//            setImage("https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp");
//            if (image === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
//                Swal.fire({
//                  icon: "warning",
//                  title: "Add Image",
//                  text: "Please add an image after that delete process work.",
//                  timer: 2000,
//                  showConfirmButton: false,
//                });
//                return;
//              }
           
           
//            Swal.fire({
//              icon: "info",
//              title: "Image Removed",
//              text: "The selected image has been removed.",
//              timer: 2000,
//              showConfirmButton: false
//            });
//          }} 
//          className="bg-red-600 mt-2 text-white px-6 py-2 rounded-lg hover:bg-red-700"
//        >
//          Remove Image
//        </button>
     
//                                         </div>

//                                     </div>
//                                     <div className='w-full'>
//                                         <h3 className='pt-[10px] font-medium'>Name</h3>
//                                         <input 
//                                         onChange={getValurorsetvalue}
//                                         value={formValue.userName}
//                                         name='userName'
                                     
//                                         placeholder='name'
//                                         type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400'  />

//                                         <h3 className='pt-[10px] font-medium'>Email</h3>
//                                         <input 
//                                        onChange={getValurorsetvalue}
//                                         name='email'
//                                         value={formValue.email}
//                                         placeholder='email'
//                                         type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' />

//                                         <h3 className='pt-[10px] font-medium'>Mob.</h3>
                                        
//                                     <input
//                                     name='phone'
//                                     placeholder='phone' 
//  onChange={getValurorsetvalue}
//  value={formValue.phone}
//                                     type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' />
                                    
//                                      <button  type='submit' className='mt-[30px] p-[10px_16px] bg-blue-500 rounded-[8px] text-white text-[16px font-serif cursor-pointer hover:bg-black border-1 hover:border-red-500'>Submit</button>
//                                     </div>
                                   

//                                 </div>
//                                  </form>
//                             }

//                             {
//                                 changeTab == Number(2) &&
                                 
                               
//                                 <form onSubmit={changePassword} className='w-full'>
//                                     <h3 className='pt-[10px] font-medium'>Old Password</h3>
//                                     <input type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' name='oldPassword' />

//                                     <h3 className='pt-[10px] font-medium'>New Password</h3>
//                                     <input type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' name='newPassword' />

//                                     <h3 className='pt-[10px] font-medium'>Confirm Password</h3>
//                                     <input type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' name='confirmPass' />


//                                     <button className='mt-[30px] p-[10px_16px] bg-blue-500 rounded-[8px] text-white text-[16px font-serif cursor-pointer hover:bg-black border-1 hover:border-red-500'>Change Password</button>
//                                 </form>


//                             }

                           
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>

//         </div>
//           </div>
//     )
// }











import React, { useContext, useEffect, useState, useCallback } from 'react'

import axios from 'axios';
// Note: Assuming 'loginContext' is available in your environment
import { loginContext } from '../context/MainContext';

// --- Custom Alert System (Replaces SweetAlert2) ---

// 1. Icon replacements (using inline SVG for the missing react-icons)
const IoCloudUploadOutline = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5h10.5a2.25 2.25 0 002.25-2.25v-1.5a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v1.5a2.25 2.25 0 002.25 2.25z" />
    </svg>
);

const MdOutlineEmail = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

const FaPhoneAlt = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25V16.25a2.25 2.25 0 00-2.25-2.25h-2.5a.75.75 0 00-.75.75v2.25a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-2.25a.75.75 0 00-.75-.75h-1.5a.75.75 0 00-.75.75v2.25a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-2.25a.75.75 0 00-.75-.75H6a2.25 2.25 0 00-2.25 2.25v1.5a2.25 2.25 0 002.25 2.25h1.5c8.284 0 15-6.716 15-15v-1.5A2.25 2.25 0 0021.75 4.5h-1.5a2.25 2.25 0 00-2.25 2.25v2.5c0 .75-.672 1.25-1.5 1.25H16.5a.75.75 0 01-.75-.75V7.5a.75.75 0 00-.75-.75h-2.25a.75.75 0 01-.75-.75V4.5a.75.75 0 00-.75-.75H9.75a.75.75 0 00-.75.75v2.25a.75.75 0 01-.75.75h-2.25a.75.75 0 00-.75-.75V4.5a2.25 2.25 0 00-2.25-2.25H2.25" />
    </svg>
);

// 2. Custom Modal Component (SweetAlert2 replacement)
const CustomAlert = ({ visible, icon, title, text }) => {
    if (!visible) return null;

    let iconClass = '';
    let iconSvg = null;
    let baseClass = 'text-white p-2 rounded-full';

    switch (icon) {
        case 'success':
            iconClass = 'bg-green-500';
            iconSvg = (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
            );
            break;
        case 'error':
            iconClass = 'bg-red-500';
            iconSvg = (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            );
            break;
        case 'warning':
            iconClass = 'bg-yellow-500';
            iconSvg = (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.32 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
            );
            break;
        case 'info':
            iconClass = 'bg-blue-500';
            iconSvg = (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            );
            break;
        default:
            iconClass = 'bg-gray-500';
            break;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 backdrop-blur-sm bg-gray-900/10 transition-opacity duration-300">
            <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-8 text-center transform transition-all duration-300 scale-100 opacity-100">
                <div className={`mx-auto w-16 h-16 flex items-center justify-center ${baseClass} ${iconClass} mb-4`}>
                    {iconSvg}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
                {text && <p className="text-gray-600 mb-4">{text}</p>}
                {/* No confirmation button needed as this is an auto-closing toast replacement */}
            </div>
        </div>
    );
};
// --- END: Custom Alert System ---

export default function AdminProfile({}) {
    let funObj = "Admin Profile"
    let [changeTab, setChangeTab] = useState(1);
    let [image, setImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)
    
    let [formValue, setFormValue] = useState({
        userName: "",
        email: "",
        phone: ""
    });

    // New State for custom alert system
    const [customAlert, setCustomAlert] = useState({
        visible: false,
        icon: '', // 'success', 'error', 'warning', 'info'
        title: '',
        text: ''
    });

    // Mocking context usage since actual context files are not available
    const { id, setId } = useContext(loginContext) 
    
    // Fallback: Using a standard mock API URL since environment variable injection (like import.meta.env) 
    // is causing compatibility warnings in the target environment.
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    
    // Custom function to trigger the SweetAlert-style modal
    const triggerAlert = useCallback((icon, title, text = '', timer = 2000) => {
        setCustomAlert({ visible: true, icon, title, text });
        if (timer) {
            setTimeout(() => setCustomAlert(prev => ({ ...prev, visible: false })), timer);
        }
    }, []);


    let changePassword = (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        
        axios.put(`${apiBaseUrl}auth/change-password/${id}`, formData)
            .then((res) => res.data)
            .then((finalRes) => {
                e.target.reset();
                if (finalRes.status === 1) {
                    // Replaced Swal.fire with triggerAlert
                    triggerAlert('success', 'Password Change Successful');
                        
                } else {
                    // Replaced Swal.fire with triggerAlert
                    triggerAlert('error', 'Enter the correct Password', finalRes.msg || 'Email or Password incorrect!');
                }
            })
            .catch(() => {
                // Replaced Swal.fire with triggerAlert
                triggerAlert('error', 'Oops...', 'Server error while changing password.');
                e.target.reset();
            })
            
    }


    let getValurorsetvalue = (e) => {
        let obj={ ...formValue}; 
        let inputName=e.target.name;
        let inputValue=e.target.value;
        obj[inputName]=inputValue;
        setFormValue(obj);
    }


    let saveProfile = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        if (id) {
            axios
                .put(`${apiBaseUrl}profile/updateprofile/${id}`, formData)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status === 1) {
                        // Replaced Swal.fire with triggerAlert
                        triggerAlert("success", finalRes.msg);
                        fetchProfile();
                    } else {
                        // Replaced Swal.fire with triggerAlert
                        triggerAlert("error", "Update Failed", finalRes.msg || "Something went wrong.");
                    }
                })
                .catch((err) => {
                    // Replaced Swal.fire with triggerAlert
                    triggerAlert("error", "API Error", "Could not connect to update endpoint.");
                    console.error("Profile Update Error:", err);
                });
        }
    };

    const fetchProfile = () => {
        if (!id) return;

        axios.get(`${apiBaseUrl}profile/getprofile/${id}`)
            .then((res) => {
                if (res.data.status === 1) {
                    
                    const profile = res.data.profile;
                 let  {categoryImage} = profile 
                    setFormValue({
                        userName: profile.userName || "",
                        email: profile.email || "",
                        phone: profile.phone || "",
                       
                        
                    });

                  
                        // We append the specific path and filename to the base URL
                        setImage(res.data.staticPath + categoryImage);
                  
                }
            })
            .catch((err) => console.error(err));
    };


    useEffect(() => {
        fetchProfile();
    }, [id]);

    // --- END: PRESERVED LOGIC & STATE ---


    return (
        <div className='min-h-screen bg-gray-50 p-4 sm:p-8 font-inter'>
            
            {/* Render the Custom Alert Component */}
            <CustomAlert 
                visible={customAlert.visible}
                icon={customAlert.icon}
                title={customAlert.title}
                text={customAlert.text}
            />

            {/* Breadcrumb/Header Area */}
            <div className="max-w-7xl mx-auto mb-8">
                <p className="text-sm text-gray-500 font-medium">Home / <span className="text-gray-900 font-semibold">{funObj}</span></p>
            </div>

            {/* Main Content Card */}
            <div className="max-w-7xl mx-auto bg-white shadow-2xl rounded-xl p-4 sm:p-8">
                
                {/* Header Title */}
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b pb-2">Admin Profile</h2>

                {/* Profile Grid: Stacked on mobile, 2 columns on medium screens and up */}
                <div className='grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 md:gap-12'>
                    
                    {/* LEFT PANEL: PROFILE SUMMARY CARD */}
                    <div className='w-full mt-6'>
                        <div className='bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100'>
                            
                            {/* Profile Image and Name Section */}
                            <div className='p-6 text-center bg-indigo-600/10'>
                                <div className='flex justify-center mb-4'>
                                    <div className='w-32 h-32 rounded-full bg-indigo-500 flex items-center justify-center p-1 shadow-lg'>
                                        <img
                                            src={image}
                                            alt="Admin Profile"
                                            className='w-full h-full object-cover rounded-full border-4 border-white'
                                            // Fallback for broken/placeholder image
                                            onError={(e) => e.target.src = 'https://placehold.co/128x128/818CF8/FFFFFF?text=A'}
                                        />
                                    </div>
                                </div>
                                <h3 className='text-xl font-bold text-gray-900'>{formValue.userName || 'Administrator'}</h3>
                                <p className='text-sm text-indigo-600 font-medium'>System Admin</p>
                            </div>

                            {/* Contact Information Section */}
                            <div className='p-6 bg-gray-50 border-t border-gray-200'>
                                <h3 className='text-lg font-semibold text-gray-800 mb-3'>Contact Information</h3>
                                <div className='space-y-3'>
                                    <p className='text-base flex items-center gap-3 text-gray-700'>
                                        <FaPhoneAlt className='text-indigo-500 text-lg w-5 h-5 flex-shrink-0 stroke-2'/>
                                        <span className="truncate">{formValue.phone || 'N/A'}</span>
                                    </p>
                                    <p className='text-base flex items-center gap-3 text-gray-700'>
                                        <MdOutlineEmail className='text-indigo-500 text-xl w-5 h-5 flex-shrink-0 stroke-2'/>
                                        <span className="truncate">{formValue.email || 'N/A'}</span>
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                    
                    {/* RIGHT PANEL: EDIT PROFILE & CHANGE PASSWORD FORMS */}
                    <div className='w-full p-0 sm:p-2'>

                        {/* Tabs Navigation */}
                        <div className='flex border-b border-gray-200 mb-8'>
                            <button
                                type="button"
                                className={`py-3 px-4 text-lg font-semibold transition-colors duration-200 ${
                                    changeTab === 1
                                        ? 'text-indigo-600 border-b-4 border-indigo-600'
                                        : 'text-gray-500 hover:text-indigo-600 hover:border-b-4 hover:border-indigo-100'
                                }`}
                                onClick={() => setChangeTab(1)}
                            >
                                Edit Profile
                            </button>
                            <button
                                type="button"
                                className={`py-3 px-4 text-lg font-semibold transition-colors duration-200 ${
                                    changeTab === 2
                                        ? 'text-indigo-600 border-b-4 border-indigo-600'
                                        : 'text-gray-500 hover:text-indigo-600 hover:border-b-4 hover:border-indigo-100'
                                }`}
                                onClick={() => setChangeTab(2)}
                            >
                                Change Password
                            </button>
                        </div>

                        {/* TAB 1: EDIT PROFILE FORM */}
                        {changeTab === 1 && (
                            <form onSubmit={saveProfile} className='space-y-6'>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-1'>
                                    
                                    {/* Left: Image Upload Area */}
                                    <div className='space-y-4'>
                                        <label className="text-base font-semibold text-gray-700 mb-2 block">Profile Image</label>
                                        <div className="flex flex-col items-center space-y-3">
                                            
                                            {/* Image Preview / Drop Area */}
                                            <label
                                                htmlFor="file-upload"
                                                className="w-full max-w-[200px] h-48 border-2 border-dashed border-gray-300 rounded-xl flex flex-col justify-center items-center text-gray-400 cursor-pointer overflow-hidden transition-all duration-300 hover:border-indigo-500/50 relative"
                                            >
                                                <img src={image} alt="Profile Preview" className="w-full h-full object-cover" />
                                                {/* Fallback Icon for visual cue */}
                                                {image.includes('Preview%2BImage') && (
                                                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-[1px]">
                                                        <IoCloudUploadOutline className="text-4xl text-gray-500 w-10 h-10 stroke-1" />
                                                        <p className="text-sm mt-1 text-gray-600">Click to Upload</p>
                                                    </div>
                                                )}
                                            </label>

                                            {/* Hidden File Input (Logic preserved) */}
                                            <input
                                                onChange={(e) => {
                                                    if (e.target.files && e.target.files[0]) {
                                                        // Image Added (Logic preserved)
                                                        setImage(URL.createObjectURL(e.target.files[0]));
                                                        getValurorsetvalue(e);
                                                
                                                        // Replaced Swal.fire with triggerAlert
                                                        triggerAlert("success", "Image Added", "Your image has been uploaded successfully.");
                                                    } else {
                                                        // ⚠️ No image selected (Logic preserved)
                                                        // Replaced Swal.fire with triggerAlert
                                                        triggerAlert("warning", "Add Image", "Please add an image before submitting.");
                                                        return;
                                                    }
                                                }}
                                                type="file"
                                                id="file-upload"
                                                name="categoryImage"
                                                className="hidden"
                                            />

                                            {/* Remove Image Button (Logic preserved) */}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (image.includes('Preview%2BImage')) { // Check if it's still the placeholder image
                                                        // Replaced Swal.fire with triggerAlert
                                                        triggerAlert("warning", "Add Image", "Please add an image before the remove process works.");
                                                        return;
                                                    }
                                                    
                                                    setImage("https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp");
                                                    
                                                    // Replaced Swal.fire with triggerAlert
                                                    triggerAlert("info", "Image Removed", "The selected image has been removed.");
                                                }} 
                                                className="bg-red-500 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-red-600 shadow-md transition duration-150 transform hover:scale-[1.01]"
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    </div>

                                    {/* Right: Profile Details Inputs */}
                                    <div className='space-y-6'>
                                        {/* Name Input */}
                                        <label className='block'>
                                            <span className='text-base font-semibold text-gray-700'>Name</span>
                                            <input 
                                                onChange={getValurorsetvalue}
                                                value={formValue.userName}
                                                name='userName'
                                                placeholder='Enter your full name'
                                                type='text' 
                                                className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm' 
                                            />
                                        </label>
                                        
                                        {/* Email Input */}
                                        <label className='block'>
                                            <span className='text-base font-semibold text-gray-700'>Email</span>
                                            <input 
                                                onChange={getValurorsetvalue}
                                                name='email'
                                                value={formValue.email}
                                                placeholder='example@domain.com'
                                                type='email' 
                                                className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm' 
                                            />
                                        </label>
                                        
                                        {/* Phone Input */}
                                        <label className='block'>
                                            <span className='text-base font-semibold text-gray-700'>Mobile Number</span>
                                            <input
                                                name='phone'
                                                placeholder='Enter phone number' 
                                                onChange={getValurorsetvalue}
                                                value={formValue.phone}
                                                type='text' 
                                                className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm' 
                                            />
                                        </label>
                                        
                                    </div>
                                </div>
                                
                                {/* Submit Button for Profile */}
                                <button 
                                    type='submit' 
                                    className='w-full mt-6 py-3 bg-indigo-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-indigo-700 transition duration-150 transform hover:scale-[1.01]'
                                >
                                    Save Profile Changes
                                </button>
                            </form>
                        )}

                        {/* TAB 2: CHANGE PASSWORD FORM */}
                        {changeTab === 2 && (
                            <form onSubmit={changePassword} className='w-full space-y-6 max-w-lg mx-auto'>
                                
                                {/* Old Password */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700'>Old Password</span>
                                    <input 
                                        type='password' 
                                        name='oldPassword' 
                                        placeholder='Enter old password'
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm' 
                                    />
                                </label>

                                {/* New Password */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700'>New Password</span>
                                    <input 
                                        type='password' 
                                        name='newPassword' 
                                        placeholder='Enter new password'
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm' 
                                    />
                                </label>

                                {/* Confirm Password */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700'>Confirm New Password</span>
                                    <input 
                                        type='password' 
                                        name='confirmPass' 
                                        placeholder='Confirm new password'
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 shadow-sm' 
                                    />
                                </label>


                                {/* Submit Button for Password Change */}
                                <button 
                                    type="submit"
                                    className='w-full mt-6 py-3 bg-red-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-red-700 transition duration-150 transform hover:scale-[1.01]'
                                >
                                    Change Password
                                </button>
                            </form>
                        )}
                        
                    </div>

                </div>
            </div>

        </div>
    )
}
