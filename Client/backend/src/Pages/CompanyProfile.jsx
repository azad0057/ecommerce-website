// import React from 'react'

// import { IoCloudUploadOutline } from "react-icons/io5";
// import { MdOutlineEmail } from "react-icons/md";
// import { FaPhoneAlt } from "react-icons/fa";

// export default function CompanyProfile() {
//     let funObj = "Company Profile"

//     return (
//         <div>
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
          
//             <div className='my-[40px] mx-[20px] '>
//                 <form className='w-[100%]'>
//                     <div className='grid grid-cols-[30%_65%] items-center justify-between gap-[30px]'>
//                         <div className='mt-[20px]'>
//                             <h3 className='font-bold pb-[10px]'>Category Image</h3>
//                             <div className="flex items-center justify-center w-full">

//                                 <label for="dropzone-file" className="p-[20px] flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500 dark:hover:bg-gray-600">
//                                     <div className="flex flex-col items-center justify-center pt-5 pb-6">
//                                         <IoCloudUploadOutline className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />

//                                         <p className="mb-2 text-sm text-gray-500 dark:text-gray-400"><span className="font-semibold">Click to upload</span> or drag and drop</p>
//                                         <p className="text-xs text-gray-500 dark:text-gray-400">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
//                                     </div>
//                                     <input id="dropzone-file" type="file" className="hidden" />
//                                 </label>
//                             </div>

//                         </div>
//                         <div>
//                             <h3 className='pt-[10px] font-medium'>Name</h3>
//                             <input type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' placeholder='Name' />

//                             <h3 className='pt-[10px] font-medium'>Email</h3>
//                             <input type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' placeholder='xyz@gmail.com' />

//                             <h3 className='pt-[10px] font-medium'>Mob.</h3>
//                             <input type='text' className='mt-[10px] w-[100%] p-[8px] text-[14px] border text-gray-400 rounded-[5px]  border-gray-400' placeholder='+91.............' />
//                         </div>

//                     </div>

//                     <div className='mt-[20px]'>
//                         <h3 className='font-medium'>Address</h3>
//                         <textarea className=' mt-[5px] w-full p-[20px] text-[14px] text-gray-500 rounded-[8px] border border-gray-500' placeholder='Address'></textarea>
//                     </div>

//                     <div className='mt-[20px]'>
//                         <h3 className='font-medium'>Google Map URL</h3>
//                         <textarea className=' mt-[5px] w-full p-[20px] text-[14px] text-gray-500 rounded-[8px] border border-gray-500' placeholder='Google Map URL'></textarea>
//                     </div>
//                     <div className='mt-[20px]'>
//                         <iframe className='w-full border border-gray-300 p-[10px] rounded-[5px]'></iframe>
//                     </div>

//                     <button className='mt-[30px] p-[10px_16px] bg-blue-500 rounded-[8px] text-white text-[16px font-serif cursor-pointer hover:bg-black border-1 hover:border-red-500'>Submit</button>
//                 </form>
//             </div>

//         </div>
//          </div>
//           </div>
//     )
// }



import React, { useState, useCallback, useContext } from 'react'
import axios from "axios";
import { useEffect } from 'react';
import { useParams } from 'react-router';
 import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'
import { loginContext } from '../context/MainContext';



// --- INLINE SVG ICON REPLACEMENTS (for single-file mandate) ---
const IconUpload = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5h10.5a2.25 2.25 0 002.25-2.25v-1.5a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v1.5a2.25 2.25 0 002.25 2.25z" />
    </svg>
);
const IconEmail = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);
const IconPhone = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25V16.25a2.25 2.25 0 00-2.25-2.25h-2.5a.75.75 0 00-.75.75v2.25a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-2.25a.75.75 0 00-.75-.75h-1.5a.75.75 0 00-.75.75v2.25a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75v-2.25a.75.75 0 00-.75-.75H6a2.25 2.25 0 00-2.25 2.25v1.5a2.25 2.25 0 002.25 2.25h1.5c8.284 0 15-6.716 15-15v-1.5A2.25 2.25 0 0021.75 4.5h-1.5a2.25 2.25 0 00-2.25 2.25v2.5c0 .75-.672 1.25-1.5 1.25H16.5a.75.75 0 01-.75-.75V7.5a.75.75 0 00-.75-.75h-2.25a.75.75 0 01-.75.75v2.25a.75.75 0 00-.75.75H9.75a.75.75 0 00-.75.75v2.25a.75.75 0 01-.75.75h-2.25a.75.75 0 00-.75-.75V4.5a2.25 2.25 0 00-2.25-2.25H2.25" />
    </svg>
);
const IconFacebook = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
    </svg>
);
const IconTwitter = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 4.01c-.722.321-1.49.537-2.298.636.832-.499 1.464-1.29 1.764-2.24.786.467 1.642.805 2.56.986-.74.44-1.597.75-2.484.92.784-.498 1.41-1.288 1.764-2.238zM19.38 6.55c.78-.506 1.41-1.288 1.764-2.238-.786.467-1.642.805-2.56.986.74.44 1.597.75 2.484.92-.784.498-1.41-1.288-1.764-2.238z"/>
        <path d="M18.9 4.363c.722-.32 1.49-.536 2.298-.636-.832.499-1.464 1.29-1.764 2.24-.786-.467-1.642-.805-2.56-.986.74-.44 1.597-.75 2.484-.92z"/>
        <path d="M19.64 6.786c.002.046.002.09.002.136 0 5.517-4.212 11.97-11.97 11.97-2.376 0-4.6-1.025-6.07-2.812.316.037.638.056.963.056 1.892 0 3.633-.64 5.035-1.777-1.77-.03-3.262-1.205-3.77-2.822.25.048.5.074.757.074.37 0 .73-.048 1.07-.132-1.92-.387-3.376-2.083-3.376-4.043v-.05c.57.317 1.223.51 1.9.53-1.12-.75-1.848-1.99-1.848-3.38v-.043c0-.74.195-1.45.54-2.07 2.064 2.52 5.16 4.18 8.65 4.35-2.73 2.15-6.52 1.957-8.914-.543-.09.38-.137.77-.137 1.17 0 .84.22 1.63.604 2.33-.25.048-.5.074-.757.074z"/>
    </svg>
);
const IconInstagram = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
);
const IconLinkedIn = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/>
        <path d="M2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
    </svg>
);
// --- END OF ICONS ---

// Component to render a clickable social link icon
const SocialIconLink = ({ url, Icon, colorClass, name }) => {
    if (!url) return null;
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${name} Link: ${url}`}
            className={`p-3 rounded-full transition-all duration-300 ${colorClass} hover:scale-110 shadow-md flex items-center justify-center`}
        >
            <Icon className="w-6 h-6 text-white" />
        </a>
    );
};

export default function CompanyProfile() {

     let apiBaseUrl = import.meta.env.VITE_APIBASEURL
      
       const { id, setId } = useContext(loginContext) 

    const funObj = "Company Profile";
    const [imagePreview, setImagePreview] = useState('https://placehold.co/250x180/E0E7FF/4F46E5?text=Company+Logo');
    const [imageFile, setImageFile] = useState(null);

    const [formData, setFormData] = useState({
        companyName: "",
        email: "",
        phone: "",
        address: "",
        mapUrl: "",
        facebook: "",
        twitter: "",
        instagram: "",
        linkedin: "",
    });

    // Universal change handler for all text inputs
    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }, []);

    // File input handler
    const handleFileChange = useCallback((e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
            console.log("Image selected:", file.name);
        }
    }, []);




    const extractMapSrc = useCallback((mapInput) => {
        if (!mapInput || !mapInput.trim()) return '';

        // 1. Check if the input is a full iframe tag
        const iframeMatch = mapInput.match(/<iframe.*?src=["'](.*?)["']/i);
        if (iframeMatch && iframeMatch[1]) {
            return iframeMatch[1];
        }
        // 2. Otherwise, assume it is just the URL
        return mapInput;
    }, []);












    // Form Submission handler
    const handleSubmit = useCallback((e) => {
        e.preventDefault();

        // In a real application, you would create a FormData object here
        const dataToSend = new FormData();
        Object.keys(formData).forEach(key => {
             if (key === 'mapUrl') {
                dataToSend.append(key, extractMapSrc(formData[key]));
            } else {
                dataToSend.append(key, formData[key]);
            }
        });
        if (imageFile) {
            dataToSend.append('companyImage', imageFile);
        }

        // --- API INTEGRATION POINT ---
        console.log("--- Form Data Ready for API Submission ---");
        console.log("Form Values:", formData);
        console.log("Image File:", imageFile ? imageFile.name : "No file selected");
        console.log("------------------------------------------");
        
       
                   axios
                       .put(`${apiBaseUrl}companyprofile/updatecompanyprofile/${id}`, dataToSend)
                       .then((res) => res.data)
                       .then((finalRes) => {
                           if (finalRes.status === 1) {
                               // Replaced Swal.fire with triggerAlert
                               Swal.fire("Success", finalRes.msg, "success");
                               fetchCompanyProfile();
                           } else {
                               // Replaced Swal.fire with triggerAlert
                                Swal.fire("Error", finalRes.msg || "Save failed", "error");
                           }
                       })
                       .catch((err) => {
                           // Replaced Swal.fire with triggerAlert
                           Swal.fire("Error", "API error, please try again later.", "error");
                           console.error("Profile Update Error:", err);
                       });
              

        
    }, [formData, imageFile]);

const fetchCompanyProfile = async () => {
    try {
      const res = await axios.get(`${apiBaseUrl}companyprofile/getcompanyprofile/${id}`);
      if (res.data.status === 1 ) {
        const c = res.data.Companyprofile;
        console.log(c)
        setFormData({
          companyName: c.companyName || "",
          email: c.email || "",
          phone: c.phone || "",
          address: c.address || "",
          mapUrl: c.mapUrl || "",
          facebook: c.facebook || "",
          twitter: c.twitter || "",
          instagram: c.instagram || "",
          linkedin: c.linkedin || "",
        });
        if (c.companyImage) setImagePreview(`${res.data.staticPath}${c.companyImage}`);
      }
    } catch (err) {
     
    }
  };

 useEffect(() => {
    if (id) fetchCompanyProfile();
}, [id]);

 const mapSrcForPreview = extractMapSrc(formData.mapUrl);

    return (
        <div className='min-h-screen bg-gray-50 p-4 sm:p-8 font-sans'>
            <div className="max-w-7xl mx-auto">
                {/* Header/Breadcrumb */}
                <div className="mb-6 p-4 border-b border-gray-200">
                    <p className="text-sm text-gray-500 font-medium">Home / <span className="text-gray-900 font-semibold">{funObj}</span></p>
                    <h2 className="text-3xl font-extrabold text-gray-900 mt-2">{funObj} Management</h2>
                </div>

                {/* Main Content Card - Form */}
                <div className="bg-white shadow-2xl rounded-xl p-6 sm:p-8 border border-gray-100">
                    
                    <form onSubmit={handleSubmit} className='space-y-8'>
                        
                        {/* --- SECTION 1: CORE DETAILS & IMAGE --- */}
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                            
                            {/* IMAGE UPLOAD AREA (Col 1) */}
                            <div className='md:col-span-1 flex flex-col items-center p-4 bg-indigo-50/50 rounded-lg'>
                                <label className="text-lg font-bold text-gray-700 mb-3 block">Company Logo</label>
                                <div className="flex flex-col items-center w-full">
                                    <label 
                                        htmlFor="file-upload" 
                                        className="w-full h-48 border-2 border-dashed border-indigo-300 rounded-xl flex flex-col justify-center items-center text-gray-400 cursor-pointer overflow-hidden transition-all duration-300 hover:border-indigo-500 relative"
                                    >
                                        <img 
                                            src={imagePreview} 
                                            alt="Company Logo Preview" 
                                            className="w-full h-full object-contain bg-white" 
                                        />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                                            <IconUpload className="w-10 h-10 text-white stroke-1" />
                                            <p className="text-sm mt-1 text-white font-semibold">Click to Change</p>
                                        </div>
                                        <input 
                                            id="file-upload" 
                                            type="file" 
                                            name="companyImage"
                                            className="hidden" 
                                            accept="image/*"
                                            onChange={handleFileChange}
                                        />
                                    </label>
                                    <p className="text-xs text-gray-500 mt-2">SVG, PNG, JPG (Max 800x400)</p>
                                </div>
                            </div>
                            
                            {/* CONTACT DETAILS INPUTS (Cols 2 & 3) */}
                            <div className='md:col-span-2 space-y-4'>
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700 flex items-center gap-2'>Name</span>
                                    <input 
                                        type='text' 
                                        name='companyName' 
                                        value={formData.companyName}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition' 
                                        placeholder='Enter company name'
                                        required
                                    />
                                </label>
                                
                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                    <label className='block'>
                                        <span className='text-base font-semibold text-gray-700 flex items-center gap-2'><IconEmail className='w-5 h-5 text-indigo-500'/> Email</span>
                                        <input 
                                            type='email' 
                                            name='email' 
                                            value={formData.email}
                                            onChange={handleChange}
                                            className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition' 
                                            placeholder='hello@company.com'
                                            required
                                        />
                                    </label>
                                    <label className='block'>
                                        <span className='text-base font-semibold text-gray-700 flex items-center gap-2'><IconPhone className='w-4 h-4 text-indigo-500'/> Mobile Number</span>
                                        <input 
                                            type='tel' 
                                            name='phone' 
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition' 
                                            placeholder='+91 98765 43210'
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* --- SECTION 2: ADDRESS AND MAP INPUT --- */}
                        <div className="border-t pt-6">
                            <h3 className='text-xl font-bold text-gray-800 mb-4'>Location Details (Input)</h3>
                            <div className='space-y-4'>
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700'>Physical Address</span>
                                    <textarea 
                                        name='address' 
                                        value={formData.address}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition resize-y' 
                                        placeholder='Full Company Address'
                                        rows="3"
                                    ></textarea>
                                </label>

                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700'>Google Map Embed URL (iFrame Source)</span>
                                    <input 
                                        type='text'
                                        name='mapUrl'
                                        value={formData.mapUrl}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 shadow-sm transition' 
                                        placeholder='Paste the Google Maps iFrame embed URL here'
                                    />
                                </label>
                            </div>
                        </div>

                        {/* --- SECTION 3: SOCIAL MEDIA LINKS INPUT --- */}
                        <div className="border-t pt-6">
                            <h3 className='text-xl font-bold text-gray-800 mb-4'>Social Media Links (Input)</h3>
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                
                                {/* Facebook */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700 flex items-center gap-2 text-blue-700'><IconFacebook className='w-5 h-5'/> Facebook URL</span>
                                    <input 
                                        type='url' 
                                        name='facebook' 
                                        value={formData.facebook}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm transition' 
                                        placeholder='https://facebook.com/companypage'
                                    />
                                </label>
                                
                                {/* Twitter */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700 flex items-center gap-2 text-gray-800'><IconTwitter className='w-5 h-5'/> X (Twitter) URL</span>
                                    <input 
                                        type='url' 
                                        name='twitter' 
                                        value={formData.twitter}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-gray-800 focus:border-gray-800 shadow-sm transition' 
                                        placeholder='https://twitter.com/company'
                                    />
                                </label>
                                
                                {/* Instagram */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700 flex items-center gap-2 text-pink-600'><IconInstagram className='w-5 h-5'/> Instagram URL</span>
                                    <input 
                                        type='url' 
                                        name='instagram' 
                                        value={formData.instagram}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500 shadow-sm transition' 
                                        placeholder='https://instagram.com/company'
                                    />
                                </label>

                                {/* LinkedIn */}
                                <label className='block'>
                                    <span className='text-base font-semibold text-gray-700 flex items-center gap-2 text-blue-800'><IconLinkedIn className='w-5 h-5'/> LinkedIn URL</span>
                                    <input 
                                        type='url' 
                                        name='linkedin' 
                                        value={formData.linkedin}
                                        onChange={handleChange}
                                        className='w-full p-3 mt-2 text-gray-800 border border-gray-300 rounded-lg focus:ring-blue-800 focus:border-blue-800 shadow-sm transition' 
                                        placeholder='https://linkedin.com/company/profile'
                                    />
                                </label>
                            </div>
                        </div>

                        {/* --- SUBMIT BUTTON --- */}
                        <div className="pt-6 border-t">
                            <button 
                                type='submit' 
                                className='w-full max-w-xs py-3 bg-indigo-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-indigo-700 transition duration-150 transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50'
                            >
                                Save Company Profile
                            </button>
                        </div>
                    </form>
                </div>
                
                {/* --- SEPARATE BOX: LIVE PREVIEW / PUBLIC DETAILS --- */}
                <div className="mt-8">
                    <h3 className='text-2xl font-extrabold text-gray-900 mb-4'>Live Preview / Public Details</h3>
                    <div className="bg-white shadow-2xl rounded-xl p-6 sm:p-8 border border-gray-100 space-y-8">
                        
                        {/* 1. Social Media Links */}
                        <div className="border-b pb-6">
                            <h4 className='text-xl font-bold text-gray-800 mb-4'>Social Links (Clickable)</h4>
                            <div className='flex flex-wrap gap-4 items-center'>
                                {/* Conditionally renders icon links for any URL that has been entered */}
                                {formData.facebook || formData.twitter || formData.instagram || formData.linkedin ? (
                                    <>
                                        <SocialIconLink url={formData.facebook} Icon={IconFacebook} colorClass="bg-blue-600" name="Facebook" />
                                        <SocialIconLink url={formData.twitter} Icon={IconTwitter} colorClass="bg-gray-800" name="X (Twitter)" />
                                        <SocialIconLink url={formData.instagram} Icon={IconInstagram} colorClass="bg-pink-600" name="Instagram" />
                                        <SocialIconLink url={formData.linkedin} Icon={IconLinkedIn} colorClass="bg-blue-800" name="LinkedIn" />
                                    </>
                                ) : (
                                    <p className="text-gray-500 italic">No social media links entered yet.</p>
                                )}
                            </div>
                        </div>
                        
                        {/* 2. Map Image/Preview */}
                        <div>
                            <h4 className='text-xl font-bold text-gray-800 mb-4'>Google Map Location</h4>
                            {mapSrcForPreview && mapSrcForPreview.startsWith('http') ? (
                                <div className='border border-gray-300 rounded-lg overflow-hidden shadow-lg w-full'>
                                    {/* Using the cleaned map source for the iframe */}
                                    <iframe 
                                        src={mapSrcForPreview} 
                                        className='w-full h-80 sm:h-96 border-0'
                                        title="Google Map Location Preview"
                                        allowFullScreen="" 
                                        loading="lazy" 
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                </div>
                            ) : (
                                <div className='bg-gray-100 p-6 rounded-lg border border-gray-200'>
                                    <p className="text-gray-500 italic mb-4">Enter a Google Map Embed URL in the form above to see the map preview here.</p>
                                    <img 
                                        src="https://placehold.co/800x300/F3F4F6/9CA3AF?text=Map+Placeholder" 
                                        alt="Map Placeholder" 
                                        className="w-full h-auto rounded-lg"
                                        onError={(e) => e.currentTarget.src = "https://placehold.co/800x300/F3F4F6/9CA3AF?text=Map+Placeholder"} 
                                    />
                                </div>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}
