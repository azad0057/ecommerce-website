import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Select from "react-select";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router';
import 'sweetalert2/src/sweetalert2.scss'
import Swal from 'sweetalert2/dist/sweetalert2.js'

// 💡 Tiptap Imports
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import { FaCloudUploadAlt } from "react-icons/fa";

// 💡 1. MenuBar Component Definition (MOVED OUTSIDE AddProduct function)
const MenuBar = ({ editor }) => {
    if (!editor) {
        return null;
    }

    return (
        <div className="flex space-x-1 p-2 border-b border-gray-300 bg-gray-50 flex-wrap">
            {/* Bold Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={`px-3 py-1 font-bold rounded text-sm ${
                    editor.isActive('bold') ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-100 border'
                }`}
            >
                B
            </button>
            {/* Italic Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={`px-3 py-1 italic rounded text-sm ${
                    editor.isActive('italic') ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-100 border'
                }`}
            >
                I
            </button>
            {/* Bullet List Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={`px-3 py-1 rounded text-sm ${
                    editor.isActive('bulletList') ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-100 border'
                }`}
            >
                • List
            </button>
            {/* Heading 1 Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={`px-3 py-1 rounded text-sm font-semibold ${
                    editor.isActive('heading', { level: 1 }) ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-100 border'
                }`}
            >
                H1
            </button>
            {/* Heading 2 Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={`px-3 py-1 rounded text-sm font-semibold ${
                    editor.isActive('heading', { level: 2 }) ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-100 border'
                }`}
            >
                H2
            </button>
            {/* Blockquote Button */}
            <button
                type="button"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={`px-3 py-1 rounded text-sm ${
                    editor.isActive('blockquote') ? 'bg-purple-600 text-white' : 'bg-white hover:bg-gray-100 border'
                }`}
            >
                "Quote"
            </button>
        </div>
    );
};
// ----------------------------------------------------------------------


export default function AddProduct() {
    let { id } = useParams();
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL;
     const navigate = useNavigate();

    // 💡 2. Tiptap Initialization (MOVED TO START of AddProduct function)
    const editor = useEditor({
        extensions: [
            StarterKit,
        ],
        content: '<p>Start typing your product description...</p>',
    });
    // ----------------------------------------------------------------------


    let [productimage, setProductImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`);
    let [backimage, setBackImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`);
    let [galleryimage, setGalleryImage] = useState(`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`);
    let [parentData, setparentData] = useState([]);
    let [subparentData, setsubparentData] = useState([]);
    let [subsubparentData, setsubsubparentData] = useState([]);
    let [colorData, setColorData] = useState([]);
    let [materialData, setMaterialData] = useState([]);
    let [color, setcolor] = useState([]);
    let [material, setmaterial] = useState([]);
     let [formValue, setFormValue] = useState({
          productName: '',
        actualPrice: '',
        salePrice: '',
        inStocks: '',
        productType: '',
        topRated: '',
        bestSelling: '',
        upSell: '',
        productOrder: '',
        
        
      });
    
    // NOTE: If you need to access the HTML content for form submission, 
    // use: const descriptionHtml = editor?.getHTML() || ''; 
    // inside your submission handler.

    let getparentCategory = () => {
        axios.get(`${apiBaseUrl}product/parent-category`)
            .then((res) => res.data)
            .then((finalres) => {
                setparentData(finalres.categoryData);
            });
    };

    let getsubCategory = (id) => {
        axios.get(`${apiBaseUrl}product/subcategory/${id}`)
            .then((res) => res.data)
            .then((finalres) => {
               
                setsubparentData(finalres.subcategoryData);
            });
    };

    let getsubsubCategory = (pid) => {
        axios.get(`${apiBaseUrl}product/subsubcategory/${pid}`)
            .then((res) => res.data)
            .then((finalres) => {
               
                setsubsubparentData(finalres.subsubcategoryData);
            });
    };

    let getColors = () => {
        axios.get(`${apiBaseUrl}product/color`)
            .then((res) => res.data)
            .then((finalres) => {
                setColorData(finalres.colorData);
            });
    };

    let getMaterial = () => {
        axios.get(`${apiBaseUrl}product/material`)
            .then((res) => res.data)
            .then((finalres) => {
                setMaterialData(finalres.materialData);
            });
    };

    const colorOptions = colorData.map((c) => ({
        value: c._id,
        label: c.colorName,
    }));

    const materialOptions = materialData.map((m) => ({
        value: m._id,
        label: m.materialName,
    }));


let saveCategory = (e) => {
  e.preventDefault();

  if (productimage === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
    Swal.fire({
      icon: "warning",
      title: "Incomplete Form",
      text: "Please fill all the fields before submitting.",
      timer: 2000,
      showConfirmButton: false,
    });
    return;
  }
  if (backimage === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
    Swal.fire({
      icon: "warning",
      title: "Incomplete Form",
      text: "Please fill all the fields before submitting.",
      timer: 2000,
      showConfirmButton: false,
    });
    return;
  }

  if (galleryimage === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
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
const productDescriptionText = editor?.state.doc.textContent || '';
formValue.append('productDesc', productDescriptionText);
 
  // Logic for UPDATE (if 'id' exists)
  if (id) {
    // START: Updated SweetAlert Confirmation for Editing Subsubcategory
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`
    }).then((result) => {
      if (result.isConfirmed) {
        axios.put(`${apiBaseUrl}product/updateproduct/${id}`, formValue) // <-- Assumed PUT endpoint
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
                navigate("/viewproduct");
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
              text: "Server error while updating product" // Updated error message
            });
          });
      } else if (result.isDenied) {
        Swal.fire("Changes are not saved", "", "info");
      }
    });
    // END: Updated SweetAlert Confirmation for Editing product
  } 
  // Logic for ADD NEW (if 'id' does NOT exist)
  else {
    axios.post(`${apiBaseUrl}product/addproduct`, formValue)
      .then((res) => res.data)
      .then((finalRes) => {
        console.log(finalRes.data)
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
            productName: '',
        actualPrice: '',
        salePrice: '',
        inStocks: '',
        productType: '',
        topRated: '',
        bestSelling: '',
        upSell: '',
        productOrder: ''
        
          });

          setProductImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );
          setBackImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );


          setGalleryImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );
          setTimeout(() => {
            navigate("/viewproduct");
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
        Swal.fire("Error", "Something went wrong while saving product", "error"); // Updated error message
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

  let funObj = id ? "Edit product" : "Add product";
  
  useEffect(() => {
  
   setFormValue({
          productName: '',
        actualPrice: '',
        salePrice: '',
        inStocks: '',
        productType: '',
        topRated: '',
        bestSelling: '',
        upSell: '',
        productOrder: '',
        parentcategoryName: '',
        subcategoryName: '',
       
         productcolor: [],
  productmaterial: [],

          });

          
  
     setProductImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );
          setBackImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );


          setGalleryImage(
            "https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp"
          );
  
  
  if(id){
    axios.get(`${apiBaseUrl}product/editproduct/${id}`)
  .then((res) => res.data)
      .then((FinalRes) => {
    console.log(FinalRes)
      let  { productImage, backImage, productGallery} = FinalRes.productData
      setFormValue({
   productName: FinalRes.productData.productName,
   
   productImage,
   backImage, 
   productGallery,
    actualPrice: FinalRes.productData.actualPrice,
        salePrice: FinalRes.productData.salePrice,
        inStocks: FinalRes.productData.inStocks,
        productType: FinalRes.productData.productType,
        topRated: FinalRes.productData.topRated,
        bestSelling: FinalRes.productData.bestSelling,
        upSell: FinalRes.productData.upSell,
   productOrder: FinalRes.productData.productOrder,
   parentcategoryName: FinalRes.productData.parentcategoryName._id,
                    subcategoryName: FinalRes.productData.subcategoryName._id,
                    subsubcategoryName: FinalRes.productData.subsubcategoryName._id,

   
});


getsubCategory(FinalRes.productData.parentcategoryName._id);
getsubsubCategory(FinalRes.productData.subcategoryName._id);



  setcolor(FinalRes.productData.productColor );
  setmaterial(FinalRes.productData.productMaterial);
  editor.commands.setContent(FinalRes.productData.productDesc || '<p>Start typing your product description...</p>');
     setProductImage(FinalRes.staticPath + productImage);
      setBackImage(FinalRes.staticPath + backImage);
       setGalleryImage(FinalRes.staticPath + productGallery);
      }
  )
  
  
  
  
  
  }
  
  },[id,])








































    useEffect(() => {
        getparentCategory();
      getColors();
        getMaterial();
    }, []);


    return (
        <section className='p-5 h-auto bg-gray-100'>
            <div className='border-y-2 border-gray-400 font-bold p-4 text-[20px]'>
                <p>Home / Product / Product Details</p>
            </div>

            <div className="border border-gray-300 rounded-md mt-4 overflow-hidden align-center">

                <div className="bg-gray-100 p-4 border-b mb-5 border-gray-300">
                    <h2 className="text-2xl font-bold">Add Product</h2>
                </div>

                {/* Main 30/70 Grid Layout */}
                  <form onSubmit={saveCategory}>
                <div className=" grid grid-cols-[30%_70%] gap-2 mt-2 p-3 pb-0">

                    {/* Left: Images (30%) */}
                    <div className=''>
                        <div className='p-1'>
                            <label className="font-bold mb-2 mt-4">Product Image</label>
                            <label
                                htmlFor="file-upload-product"
                                className="w-full h-80 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center text-gray-400 cursor-pointer"
                            >
                                <img src={productimage} alt="" className="w-full h-full object-contain rounded-md" />
                            </label>

                            {/* Hidden File Input */}
                            <input
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setProductImage(URL.createObjectURL(e.target.files[0]));
                                     

                                        Swal.fire({
                                            icon: "success",
                                            title: "Image Added",
                                            text: "Your image has been uploaded successfully.",
                                            timer: 2000,
                                            showConfirmButton: false,
                                        });
                                    } else {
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
                                id="file-upload-product"
                                name="productImage"
                                className="hidden "
                            />
                        </div>
                        <div>
                            <button
                                type="button"
                                onClick={() => {
                                    setProductImage("https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp");
                                    if (productimage === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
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

                        <div className='p-1'>
                            <label className="font-bold mb-2 mt-4">Back Image</label>
                            <label
                                htmlFor="file-upload-back"
                                className="w-full h-80 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center text-gray-400 cursor-pointer"
                            >
                                <img src={backimage} alt="" className="w-full h-full object-contain rounded-md" />
                            </label>

                            {/* Hidden File Input */}
                            <input
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setBackImage(URL.createObjectURL(e.target.files[0]));
                                      

                                        Swal.fire({
                                            icon: "success",
                                            title: "Image Added",
                                            text: "Your image has been uploaded successfully.",
                                            timer: 2000,
                                            showConfirmButton: false,
                                        });
                                    } else {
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
                                id="file-upload-back"
                                name="backImage"
                                className="hidden "
                            />
                        </div>
                        <div>
                            <button
                                type="button"
                                onClick={() => {
                                    setBackImage("https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp");
                                    if (backimage === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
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



                        <div className='p-1'>
                            <label className="font-bold mb-2 mt-4">Gallery Image</label>
                            <label
                                htmlFor="file-upload-gallery"
                                className="w-full h-80 border-2 border-dashed border-gray-300 rounded-md flex flex-col justify-center items-center text-gray-400 cursor-pointer"
                            >
                                <img src={galleryimage} alt="" className="w-full h-full object-contain rounded-md" />
                            </label>

                            {/* Hidden File Input */}
                            <input
                            multiple
                                onChange={(e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        setGalleryImage(URL.createObjectURL(e.target.files[0]));
                                      

                                        Swal.fire({
                                            icon: "success",
                                            title: "Image Added",
                                            text: "Your image has been uploaded successfully.",
                                            timer: 2000,
                                            showConfirmButton: false,
                                        });
                                    } else {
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
                                id="file-upload-gallery"
                                name="productGallery"
                                className="hidden "
                            />
                        </div>
                        <div>
                            <button
                                type="button"
                                onClick={() => {
                                    setGalleryImage("https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp");
                                    if (galleryimage === (`https://1.bp.blogspot.com/-Vd7e0FNcm-k/Xv7j8YIYRAI/AAAAAAAAAvE/B1R-kuAPlnopbLr6XhgViREGIQ2nx_i2wCLcBGAsYHQ/s1600/Preview%2BImage%2BBefore%2BUpload%2Bin%2BHTML%2BCSS%2B%2526%2BJavaScript.webp`)) {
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

                    {/* Right: Inputs and Description (70%) - CORRECTED STRUCTURE */}
                    <div className="flex flex-col gap-4"> 
                      
                        {/* 1. Inputs Section (Top, 2 Columns) */}
                        <div className="grid grid-cols-2 gap-2 my-2 p-1">
                            <div>
                                 <label className="block font-bold mb-2">Prodct Name</label>
    <input
        name='productName'
        type="text"
        placeholder="Prodct Name"
        // 💡 ADDED: value and onChange to control the input
        value={formValue.productName} 
        onChange={getValurorsetvalue} 
        className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500"
    />
                                <label className="block font-bold mb-2">Select Sub Category</label>
                                <select
                                   value={formValue.subcategoryName}
                                    onChange={(e) => {
                                         getsubsubCategory(e.target.value);
                                        getValurorsetvalue(e);
                                    }}
                                    name='subcategoryName'
                                    className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="" >Select</option>
                                    {subparentData.map((obj, index) => (
                                        <option key={index} value={obj._id} className='bg-blue-700 text-white'>
                                            {obj.subcategoryName}
                                        </option>
                                    ))}
                                </select>


                                <label className="block font-bold mb-2">Select Material</label>
                                <Select
                                    isMulti
                                    
                                    options={materialOptions}
                                    onChange={(selected) => setmaterial(selected.map((s) => s.value))
                                        
                                    }
                                    value={materialOptions.filter((option) => material.includes(option.value))}
                                    name="productMaterial[]"
                                    
                                />

                                <label className="block font-bold mb-2">Select Product Type</label>
                                <select onChange={getValurorsetvalue}   value={formValue.productType} name='productType' className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="">Nothing Selected</option>
                                    <option className='bg-blue-700 text-white' value="Featured">Featured</option>
                                    <option className='bg-blue-700 text-white' value="New Arrivals">New Arrivals</option>
                                    <option className='bg-blue-700 text-white' value="Onsale">Onsale</option>
                                </select>

                                <label className="block font-bold mb-2">Is Top Rated</label>
                                <select onChange={getValurorsetvalue}   value={formValue.topRated} name='topRated' className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="">Nothing Selected</option>
                                    <option className='bg-blue-700 text-white' value={true}>Yes</option>
                                    <option className='bg-blue-700 text-white' value={false}>No</option>
                                </select>

                                <label className="block font-bold mb-2">Actual Price</label>
                                <input
                                onChange={getValurorsetvalue}   value={formValue.actualPrice}
                                    name='actualPrice'
                                    type="number"
                                    placeholder="Actual Price"
                                    className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500"
                                />

                                <label className="block font-bold mb-2">Total In Stocks</label>
                                <input
                                onChange={getValurorsetvalue}   value={formValue.inStocks}
                                    name='inStocks'
                                    type="number"
                                    placeholder="Total In Stocks"
                                    className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500"
                                />

                            </div>
                            <div>


                                <label className="block font-bold mb-2">Select Parent Category</label>
                                <select
                                    value={formValue.parentcategoryName}
                                    name="parentcategoryName"
                                    onChange={(e) => {
                                        getsubCategory(e.target.value);
                                        getValurorsetvalue(e);
                                    }}

                                    className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="" >Select</option>
                                    {parentData.map((obj, index) => (
                                        <option key={index} value={obj._id} className='bg-blue-700 text-white'>
                                            {obj.categoryName}
                                        </option>
                                    ))}
                                </select>

                                <label className="block font-bold mb-2">Select Sub Sub Category</label>
                                <select 
                                value={formValue.subsubcategoryName}
                                onChange={(e) => {
                                      
                                        getValurorsetvalue(e);
                                    }}  
                                     name='subsubcategoryName' className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="" >Select</option>
                                    {subsubparentData.map((obj, index) => (
                                        <option key={index} value={obj._id} className='bg-blue-700 text-white'>
                                            {obj.subsubcategoryName}
                                        </option>
                                    ))}
                                </select>

                                <label className="block font-bold mb-2">Select Color</label>
                                <Select
                                    isMulti
                                    options={colorOptions}
                                    onChange={(selected) => setcolor(selected.map((s) => s.value))}
                                    value={colorOptions.filter((option) => color.includes(option.value))}
                                    name='productColor[]'
                                />

                                <label className="block font-bold mb-2">Is Best Selling</label>
                                <select onChange={getValurorsetvalue}   value={formValue.bestSelling} name='bestSelling' className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="">Nothing Selected</option>
                                    <option className='bg-blue-700 text-white' value={true}>Yes</option>
                                    <option className='bg-blue-700 text-white' value={false}>No</option>
                                </select>

                                <label className="block font-bold mb-2">Is Upsell</label>
                                <select onChange={getValurorsetvalue}   value={formValue.upSell} name='upSell' className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500">
                                    <option className='bg-blue-700 text-white' value="">Nothing Selected</option>
                                    <option className='bg-blue-700 text-white' value={true}>Yes</option>
                                    <option className='bg-blue-700 text-white' value={false}>No</option>
                                </select>

                                <label className="block font-bold mb-2">Sale Price</label>
                                <input
                                onChange={getValurorsetvalue}   value={formValue.salePrice}
                                    name='salePrice'
                                    type="number"
                                    placeholder='Sale Price'
                                    className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500"
                                />

                                {/* Order */}
                                <label className="block font-bold mb-2">Order</label>
                                <input
                                onChange={getValurorsetvalue}   value={formValue.productOrder}
                                    name='productOrder'
                                    type="number"
                                    className="w-full border border-gray-300 rounded-md p-2 mb-5 focus:outline-none focus:border-purple-500"
                                />
                            </div>
                        </div>

                        {/* 2. Product Description Section (Bottom, Full Width) */}
                        <div className=''>
                            <div className="">
                                <label className="block font-bold mb-2">Product Description</label>

                                <div className="border border-gray-300 rounded-md mb-5">
                                    {/* The custom toolbar */}
                                    <MenuBar editor={editor} />

                                    {/* The main editor content area */}
                                    <div className="p-2 min-h-[150px] focus:outline-none">
                                        <EditorContent editor={editor} />
                                    </div>
                                </div>
                            </div>
                            
                            {/* Add Category Button */}
                            <button  type="submit" className="mt-4 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700">
                                Add Category
                            </button>
                        </div>
                        
                    </div>
                    
                </div>
                </form>
            </div>
        </section>
    )
}