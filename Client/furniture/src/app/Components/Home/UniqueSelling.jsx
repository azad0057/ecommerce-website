import React from 'react'
import { IoEarth } from "react-icons/io5";
import { FaEarthAfrica } from "react-icons/fa6";
export default function UniqueSelling() {
  return (
    <section className='my-6  bg-gray-200'>

 <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 text-center">

        
        <div className="py-5">
          <div className="flex justify-center py-3 items-center">
            <FaEarthAfrica className="text-6xl text-black p-5 border-2 bg-gray-200 rounded-full hover:border-[#c19a7c]" />
          </div>
          <h1 className="text-2xl font-bold py-2 text-[#c19a7c]">Free Shipping</h1>
          <p className="text-gray-500">Free shipping on all orders</p>
        </div>

        
        <div className="py-5">
          <div className="flex justify-center py-3 items-center">
            <FaEarthAfrica className="text-6xl text-black p-5 border-2 bg-gray-200 rounded-full hover:border-[#c19a7c]" />
          </div>
          <h1 className="text-2xl font-bold py-2 text-[#c19a7c]">24/7 Support</h1>
          <p className="text-gray-500">We are here to help anytime</p>
        </div>

     
        <div className="py-5">
          <div className="flex justify-center py-3 items-center">
            <FaEarthAfrica className="text-6xl text-black p-5 border-2 bg-gray-200 rounded-full hover:border-[#c19a7c]" />
          </div>
          <h1 className="text-2xl font-bold py-2 text-[#c19a7c]">Secure Payment</h1>
          <p className="text-gray-500">100% safe and reliable checkout</p>
        </div>

      </div>




    </section>








  )
}
