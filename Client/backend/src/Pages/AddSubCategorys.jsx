import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaCloudUploadAlt } from "react-icons/fa";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'

export default function AddSubCategorys() {


  let { id } = useParams();
    let [image, setImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)
       let [parentData,setparentData]=useState([])
 let [formValue, setFormValue] = useState({
    subcategoryName: "",
    parentcategoryName: "",
  
    subcategoryOrder: ""
  });

     let apiBaseUrl=import.meta.env.VITE_APIBASEURL;

     const navigate = useNavigate();




let getparentCategory=()=>{
    axios.get(`${apiBaseUrl}subcategory/parent-category`)
    .then((res)=>res.data)
    .then((finalres)=>{
      console.log(finalres)
      setparentData(finalres.categoryData);
      
    })
  }







   let saveCategory = (e) => {
  e.preventDefault();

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
  
  if (id) {
    // START: Updated SweetAlert Confirmation for Editing Subcategory
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}subcategory/updatesubcategory/${id}`, formValue)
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
                navigate("/viewsubcategorys");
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
              text: "Server error while updating subcategory" // Updated error message
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });
    // END: Updated SweetAlert Confirmation for Editing Subcategory
  } else {

    // Logic for Adding New Subcategory
    axios.post(`${apiBaseUrl}subcategory/addsubcategory`, formValue)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes)
        if (finalRes.status == 1) {
          Swal.fire({
            icon: "success",
            title: "Success!",
            text: finalRes.msg,
            showConfirmButton: false,
            timer: 2000
          });

          setFormValue({
            subcategoryName: "",
            parentcategoryName: "",
            subcategoryOrder: ""
          });

          setImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );

          setTimeout(() => {
            navigate("/viewsubcategorys");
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
        Swal.fire("Error", "Something went wrong while saving subcategory", "error"); // Updated error message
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

  let funObj = id ? "Edit Subcategory" : "Add Subcategory";
  
  useEffect(() => {
  
   setFormValue({
           subcategoryName: "",
           parentcategoryName: "",

   subcategoryOrder: ""
          });
  
    setImage(
          "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
        );
  
  
  if(id){
    axios.get(`${apiBaseUrl}subcategory/editsubcategory/${id}`)
  .then((res) => res.data)
      .then((FinalRes) => {
     console.log(FinalRes)
     let  {subcategoryImage } = FinalRes.subcategoryData
      setFormValue({
           subcategoryName: FinalRes.subcategoryData.subcategoryName,
           parentcategoryName: FinalRes.subcategoryData.parentcategoryName,
            subcategoryImage,
            subcategoryOrder: FinalRes.subcategoryData.subcategoryOrder
          });
    
             setImage(FinalRes.staticPath + subcategoryImage);
      }
  )
  
  
  
  
  
  }
  
  },[id])




useEffect(()=>{
    getparentCategory()
  },[])






















  return (
    <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 text-[20px]'>
<p>Home
/
{funObj}</p>
</div>
  {/* Card Container */}
  <div className="border border-gray-300 rounded-md mt-4 overflow-hidden">
    
    {/* Header */}
    <div className="bg-gray-100 p-4 border-b border-gray-300">
      <h2 className="text-2xl font-bold">Add Sub Category</h2>
    </div>
 <form onSubmit={saveCategory}>
    {/* Form Section */}
    <div className="p-2 grid grid-cols-[30%_69%] gap-2 ">
      
      {/* Left: Image Upload */}
      <div >
        <label className="font-bold mb-2">Category Image</label>  
        <label
        htmlFor="file-upload"
        className="w-80 h-80 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center text-gray-400 cursor-pointer"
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
  name="subcategoryImage"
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
        
        
       <label className="block font-bold mb-2">Parent Category Name</label>
<select  
  name="parentcategoryName"
  onChange={getValurorsetvalue}
  value={formValue.parentcategoryName}
  className="border border-gray-300 rounded-md w-full p-3 mb-6 focus:outline-none focus:border-purple-500"
>
  <option value="">Select</option>
  {parentData.map((obj, index) => (
    <option key={index} value={obj._id}>
      {obj.categoryName}
    </option>
  ))}
</select>
        <label className="block font-bold mb-2">Sub Category Name</label>
        <input 
         onChange={getValurorsetvalue}   value={formValue.subcategoryName}
          name='subcategoryName'
         type="text" 
          placeholder="Category Name" 
          className="w-full border border-gray-300 rounded-md p-3 mb-6 focus:outline-none focus:border-purple-500"
        />

        {/* Order */}
        <label className="block font-bold mb-2">Sub Category Order</label>
        <input 
          onChange={getValurorsetvalue}   value={formValue.subcategoryOrder}
          name='subcategoryOrder'
          
          type="number" 
         
          className="border border-gray-300 rounded-md w-full p-3 focus:outline-none focus:border-purple-500"
        />
      </div>
    </div>
    </form>
  </div>
</section>
  )
}
