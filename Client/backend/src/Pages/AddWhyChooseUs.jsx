import React from 'react';
import { useEffect, useState } from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router';
import axios from 'axios';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'


export default function AddWhyChooseUs() {



 let { id } = useParams();
    let [image, setImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)
      
 let [formValue, setFormValue] = useState({
    titleName: "",
   
    Order: "",
    Description: ""
  });

     let apiBaseUrl=import.meta.env.VITE_APIBASEURL;

     const navigate = useNavigate();

  let savewhyChoose = (e) => {
  e.preventDefault();

  // Assuming 'id' is available in the component scope (from useParams)
  // Check if all necessary fields are filled (image is mandatory)
  if (image === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
    Swal.fire({
      icon: "warning",
      title: "Incomplete Form",
      text: "Please fill all the fields before submitting.",
      timer: 2000,
      showConfirmButton: false,
    });
    return;
  }
  
  let formValue = new FormData(e.target);
  
  // Logic for UPDATE (if 'id' exists)
  if (id) {
    // START: SweetAlert Confirmation for Editing Why Choose Us
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}whychoose/updatewhychoose/${id}`, formValue) // <-- Assumed PUT endpoint
          .then((res) => res.data)
          .then((finalRes) => {
            if (finalRes.status === 1) {
              Swal.fire({ 
                icon: "success", 
                title: finalRes.msg, 
                showConfirmButton: false,
                timer: 1500 
              });
              setTimeout(() => {
                navigate("/viewwhychooseus");
              }, 2000);
            } else {
              Swal.fire({ 
                icon: "error", 
                title: "Oops...", 
                text: finalRes.errMessage || "Something went wrong!" 
              });
            }
          })
          .catch(() => {
            Swal.fire({ 
              icon: "error", 
              title: "Oops...",
              text: "Server error while updating Why Choose Us item" // Updated error message
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });
    // END: SweetAlert Confirmation for Editing Why Choose Us
  } 
  // Logic for ADD NEW (if 'id' does NOT exist)
  else {
    axios.post(`${apiBaseUrl}whychoose/addwhychoose`, formValue)
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status == 1) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: finalRes.msg,
            showConfirmButton: false,
            timer: 2000
          });

          // Reset form on successful add
          setFormValue({
            titleName: "",
            Order: "",
            Description: ""
          });

          setImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );

          setTimeout(() => {
            navigate("/viewwhychooseus");
          }, 2000);
        } else {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: finalRes.errMessage
          });
        }
      })
      .catch(() => {
        Swal.fire("Error", "Something went wrong while saving Why Choose Us item", "error");
      });
  }
};
  let getValurorsetvalue = (e) => {
    let obj={ ...formValue}; 
    // obj[e.target.name]=e.target.value;
    // setFormValue(obj);
    let inputName=e.target.name;
    let inputValue=e.target.value;
    obj[inputName]=inputValue;
    setFormValue(obj);

  }

  let funObj = id ? "Edit Why choose Us" : "Add Why Choose Us";
  
useEffect(() => {
  
   setFormValue({
    titleName: "",
  
    Order: "",
    Description: ""
          });
  
    setImage(
          "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
        );
  
  
  if(id){
    axios.get(`${apiBaseUrl}whychoose/editwhychoose/${id}`)
  .then((res) => res.data)
      .then((FinalRes) => {
     console.log(FinalRes)
      let  { categoryImage } = FinalRes.whychooseData
      setFormValue({
            titleName: FinalRes.whychooseData.titleName,
             categoryImage,
            Order: FinalRes.whychooseData.Order,
            Description: FinalRes.whychooseData.Description
          });
               setImage(FinalRes.staticPath + categoryImage);
  
      }
  )
  
  
  
  
  
  }
  
  },[id])
  
  






















  return (
    <div> <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 text-[20px]'>
<p>Home
/
{funObj}</p>
</div>
  {/* Card Container */}
  <div className="border border-gray-300 rounded-md mt-4 overflow-hidden">
    
    {/* Header */}
    <div className="bg-gray-100 p-4 border-b border-gray-300">
      <h2 className="text-2xl font-bold">{funObj}</h2>
    </div>
 <form onSubmit={savewhyChoose}>
    {/* Form Section */}
    <div className="p-2 grid grid-cols-[32%_67%] gap-2 ">
      
      {/* Left: Image Upload */}
       <div >
        <label className="font-bold mb-2">Category Image</label>  
        <label
        htmlFor="file-upload"
        className="w-93 h-80 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center text-gray-400 cursor-pointer"
      >
       <img src={image} alt="" className="w-full h-full object-contain rounded-md" />
</label>

      {/* Hidden File Input */}
    <input
  onChange={(e) => {
    if (e.target.files && e.target.files[0]) {
      // Image Added
      setImage(URL.createObjectURL(e.target.files[0]));
      getValurorsetvalue(e);

      Swal.fire({
        icon: "success",
        title: "Image Added",
        text: "Your image has been uploaded successfully.",
        timer: 2000,
        showConfirmButton: false,
      });
    } else {
      // ⚠️ No image selected
      Swal.fire({
        icon: "warning",
        title: "Add Image",
        text: "Please add an image before submitting.",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }
  }}
  
  type="file"
  id="file-upload"
  name="categoryImage"
  className="hidden "
/>

        
       
           
          
          <div className="flex items-center gap-4 mt-4">
  <button 
    type="submit" 
    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
  >
    {funObj}
  </button>

  <button 
    type="button"
    onClick={() => {
      setImage("https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp");
      if (image === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
          Swal.fire({
            icon: "warning",
            title: "Add Image",
            text: "Please add an image after that delete process work.",
            timer: 2000,
            showConfirmButton: false,
          });
          return;
        }
      
      
      Swal.fire({
        icon: "info",
        title: "Image Removed",
        text: "The selected image has been removed.",
        timer: 2000,
        showConfirmButton: false
      });
    }} 
    className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
  >
    Remove Image
  </button>
</div>

          
        </div>
      

      {/* Right: Inputs */}
      <div>
        {/* Category Name */}
        <label className="block font-bold mb-2">Title Name</label>
        <input 
        name='titleName'
         onChange={getValurorsetvalue}   value={formValue.titleName}
          type="text" 
          placeholder="Title Name" 
          className="w-full border border-gray-300 rounded-md p-3 mb-6 focus:outline-none focus:border-purple-500"
        />

        {/* Order */}
        <label className="block font-bold mb-2">Order</label>
        <input 
         onChange={getValurorsetvalue}   value={formValue.Order}
        name='Order'
          type="number" 
          placeholder="Order" 
          className="border border-gray-300 rounded-md w-full p-3 focus:outline-none focus:border-purple-500"
        />
        <label className="block font-bold mb-2 mt-5">Description</label>
        <input 
        name='Description'
         onChange={getValurorsetvalue}   value={formValue.Description}
          type="textarea" 
         
          className="border border-gray-300 rounded-md w-full h-30 p-3 focus:outline-none focus:border-purple-500"
        />
      </div>



      

    </div>
    </form>
    <ToastContainer />
  </div>
</section></div>
  )
}
