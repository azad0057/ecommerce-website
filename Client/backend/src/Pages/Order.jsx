
  import React from 'react'
  import { FaFilter } from "react-icons/fa";
  import { BiSolidPencil } from "react-icons/bi";
  import { MdDelete } from "react-icons/md";
  
  export default function Order() {
    return (
    
      <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 text-[20px]'>
     <p>Home
/
Orders</p>
   </div>
   
   <div  className='rounded-md my-5 border border-gray-500 overflow-hidden'>
   <div className="flex justify-between items-center border-b bg-gray-100 p-4">
             <h2 className="font-bold text-[25px]">Order</h2>
             <div className="flex gap-2 items-center">
               <button className="bg-blue-600 text-white px-3 py-3 rounded flex items-center gap-1">
                 <FaFilter /> 
               </button>
               <button className="bg-green-600 text-white px-4 py-2 rounded-lg ">Change Status</button>
               <button className="bg-red-600 text-white px-4 py-2 rounded-lg ">Delete</button>
             </div>
           </div>
           <table className="w-full border-collapse table_auto">
             <thead className='bg-gray-100'>
               <tr className='text-left '>
               <th className="p-3  text-[15px]">    <button className=" bg-blue-600 text-white p-3 rounded-lg font-bold">DELETE</button> </th>
         <th className="p-3 text-[15px]"> S.NO. </th>
         <th className="p-3 text-[15px]">ORDER ID </th>
         <th className="p-3  text-[15px]">NAME</th>
         <th className="p-3  text-[15px]">QUANTITY</th>
         <th className="p-3  text-[15px] "> PRICE</th>
        
        
         <th className="p-3 text-[15px]"> DATE</th>
         <th className="p-3  text-[15px]"> STATUS</th>
         <th className="p-3  text-[15px]"> VIEW</th>
               </tr>
             </thead>
             <tbody>
               <tr >
                 <td className="p-5 py-10 w-[5%]">
           <input type="checkbox" name="userName" />
   
                 </td>
                 <td className="p-3 py-10 text-[18px]">1</td>
                 <td className="p-3 py-10 text-[18px]">Frank01</td>
                 <td className="p-3 py-10 text-[18px]">Roshan Chaurasia</td>
                 <td className="p-3 py-10 text-[18px]">2</td>
                 <td className="p-3 py-10 text-[18px] ">₹ 3500</td>
                
                
                 

                 <td className="p-3 py-10 text-[18px]">10/06/2024
                  </td>
                  <td className="p-3 py-10 text-[18px] ">Processing...</td>
                  <td className="p-3 py-10 text-[18px] "><button className=" px-3 py-2  font-bold border rounded-lg">View</button></td>
               </tr>
               <tr >
                 <td className="p-5 py-10 w-[5%]">
           <input type="checkbox" name="userName" />
   
                 </td>
                 <td className="p-3 py-10 text-[18px]">1</td>
                 <td className="p-3 py-10 text-[18px]">Frank01</td>
                 <td className="p-3 py-10 text-[18px]">Roshan Chaurasia</td>
                 <td className="p-3 py-10 text-[18px]">2</td>
                 <td className="p-3 py-10 text-[18px] ">₹ 3500</td>
                
                
                 

                 <td className="p-3 py-10 text-[18px]">10/06/2024
                  </td>
                  <td className="p-3 py-10 text-[18px] ">Processing...</td>
                  <td className="p-3 py-10 text-[18px] "><button className=" px-3 py-2  font-bold border rounded-lg">View</button></td>
               </tr>
             </tbody>
           </table>
   
   
   
   
   
   
   
   
   
   
   
   
   </div>
   
       
      </section>
   
   
   
   
     
    )
  }
  





