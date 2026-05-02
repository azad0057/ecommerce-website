
"use client"
import React, { useState } from 'react'
import { FaRegHeart } from "react-icons/fa";

export default function NewArrival({ productData, categoryData }) {

  let [product, setProduct] =useState(productData)
  let [ category, setCategory] =useState(categoryData)



console.log(categoryData)










  return (
    <>
    <section>

  <div className=" max-w-[1320px] mx-auto flex items-center justify-center py-10">

  <div className="h-[2px] w-60 bg-gradient-to-l from-gray-600 to-transparent md:hidden sm:hidden lg:block hidden"></div>

  <div className="flex lg:flex-row md:flex-row sm:flex-col flex-col lg:gap-0  md:gap-2 sm:gap-2 gap-2 ">


{
            category.map((obj, index) => {
              return (
                <button key={index}  className={`px-10 py-2 text-center text-2xl border-2 border-[#c19a7c]  font-bold`}>
                  {obj.categoryName}
                </button>
              )
            })
          }






    {/* <button className="px-10 py-2 text-center text-2xl border-2 border-[#c19a7c]  font-bold">Featured</button>
    <button className="px-10 py-2 text-inline text-center text-2xl border border-gray-300 font-bold">New Arrivals</button>
    <button className="px-10 py-2 text-center text-2xl border border-gray-300 font-bold">Onsale</button> */}
  </div>

 
   <div className="h-[2px] w-60 bg-gradient-to-r from-gray-600 to-transparent md:hidden sm:hidden lg:block hidden"></div>
</div>


<div>

</div>
    <div className='max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-3'>

    <div className="max-w-sm bg-white rounded-sm border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,2)]">
<img 
    src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" 
    alt="Product" 
    className="w-full "
  />

  <div className="p-4 text-center">
    <p className="text-gray-500 text-sm">Side and End Tables</p>
    <h2 className="text-xl font-bold text-gray-800 mt-4 ">Hrithvik Stool</h2>
          <hr className='my-4 mx-auto border-gray-300 w-50' />
    <div className="my-6 flex justify-center items-center gap-2">
      <span className="text-gray-400 line-through">Rs. 7,000</span>
      <span className="text-[#c19a7c] font-semibold">Rs. 6,000</span>
    </div>

    <div className="mb-3 flex justify-center gap-2">
      <button className="flex items-center justify-center w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-100">
        <FaRegHeart />
      </button>
      <button className="flex-1 px-4 py-2 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200">
        Add To Cart
      </button>
    </div>
  </div>
  </div>

    </div>

    </section>
    </>
  )
}
