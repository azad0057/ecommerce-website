import React from 'react'
import AsideContent from '../Common/AsideContent.jsx'
import { FaRegHeart } from "react-icons/fa";
import SortBar from '../Common/SortBar.jsx';

export default function CabinetandSiderowContent() {
  return (
    <section className="flex flex-col-reverse lg:flex-row  max-w-full mx-auto gap-4 my-8 px-2">
      
      {/* Sidebar */}
      <aside className="w-full lg:w-[550px] ">
        <AsideContent />
      </aside>

      {/* Main Content */}
      <div>
        <div className='w-full mx-auto'> <SortBar /> </div>
      <div className="w-full  grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 gap-6">
         <div className=" bg-white rounded-sm border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,2)]">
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
           <div className="w-full bg-white rounded-sm border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,2)]">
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
           <div className="w-full bg-white rounded-sm border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,2)]">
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
      </div>
    </section>
  )
}
