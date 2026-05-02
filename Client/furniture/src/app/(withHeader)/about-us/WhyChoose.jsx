"use client"
import React, { useEffect, useState } from 'react'
import { IoEarth } from "react-icons/io5";
import { FaEarthAfrica } from "react-icons/fa6";
import { FaRegSmile } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";

export default function WhyChoose({getWhychoose}) {





let [showWhychoose, setShowWhychoose] = useState([getWhychoose.companyData.slice(0, 3)])
  
  useEffect(() => {
      if (getWhychoose?.companyData) {
        setShowWhychoose(getWhychoose.companyData.slice(0, 3));
      }
    }, [getWhychoose]);



  return (
    <section className='my-10 px-4'>
         <h1 className='text-center text-4xl font-bold'>Why choose us?</h1>

 <div className="max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 text-center">
{    
showWhychoose.map((info, index)=>(


 <div key={index} className="py-5">
          <div className="flex justify-center py-3 items-center">
            <img src={getWhychoose.staticPath + info.categoryImage }  className=" mx-auto rounded-full w-24 h-24 object-coverp-5 border-2 bg-gray-200 hover:border-[#c19a7c]" />
          </div>
          <h1 className="text-2xl font-bold py-2 text-[#c19a7c]">{info.titleName}</h1>
          <p className="text-gray-500">{info.Description}</p>
        </div>







))

}
        
       

        
        

      </div>




    </section>








  )
}


























  
