import React from 'react'
import LoginDashboard from '../Common/LoginDashboard.jsx'
export default function Order() {
  return (
    <>
       <div className="max-w-[1320] mx-auto grid grid-cols-1 md:grid-cols-[30%_auto] gap-4 mb-5 px-4">
   
         <LoginDashboard />
   
         <div className=" bg-white p-6 rounded-lg shadow-sm my-10">
             <h2 className="text-2xl font-bold mb-4">Order</h2>
             <div className="overflow-x-auto">
            <table className="w-full bg-white border border-gray-300">
              <thead className='bg-gray-200 '>
                <tr className='text-center border border-gray-300'>
                  <th className="py-2 px-4 border border-gray-300">Order ID</th>
                  <th className="py-2 px-4 border border-gray-300">Date</th>
                  <th className="py-2 px-4 border border-gray-300">Status</th>
                  <th className="py-2 px-4 border border-gray-300">Total</th>
                  <th className="py-2 px-4 border border-gray-300">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className='text-center border border-gray-300'>
                  <td className="py-2 px-4 border border-gray-300 ">#12345</td>
                  <td className="py-2 px-4 border border-gray-300">2023-10-05</td>
                  <td className="py-2 px-4 border border-gray-300">Shipped</td>
                  <td className="py-2 px-4 border border-gray-300">$99.99</td>
                  <td className="py-2 px-4 border border-gray-300">View</td>
                </tr>
                <tr className='text-center border border-gray-300'>
                  <td className="py-2 px-4 border border-gray-300">#12346</td>
                  <td className="py-2 px-4 border border-gray-300">2023-10-06</td>
                  <td className="py-2 px-4 border border-gray-300">Processing</td>
                  <td className="py-2 px-4 border border-gray-300">$49.99</td>
                   <td className="py-2 px-4 border border-gray-300">View</td>
                </tr>
              </tbody>
            </table>
            </div>
           </div>
       </div>
       
      
           </>
   
  )
}
