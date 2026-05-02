import React from 'react'
import { BsThreeDotsVertical } from "react-icons/bs";

export default function Dashboard() {
  return (
    <div> <section className='p-5 h-screen bg-gray-100'>
    <div className='border-y-2 border-gray-400  font-bold p-4 mb-10 text-[20px]'>
<p>Home
/
Dashboard</p>
</div>
<div className='grid grid-cols-3 gap-2'>

  <div className='bg-purple-700 h-60  flex justify-between px-4 text-[25px] font-bold  text-white'>
     <span className='py-3' >26K (-12.4% ↓)<div>Users</div></span>
     <span className='py-5' > <BsThreeDotsVertical /></span>
  </div>

  <div className='bg-blue-500 h-60  flex justify-between px-4 text-[25px] font-bold  text-white'>
     <span className='py-3' >$6,200 (40.9% ↑)<div>Product</div></span>
     <span className='py-5' > <BsThreeDotsVertical /></span>
  </div>

  <div className='bg-yellow-500 h-60  flex justify-between px-4 text-[25px] font-bold  text-white'>
     <span className='py-3' >2.49% (84.7% ↑)<div>Category</div></span>
     <span className='py-5' > <BsThreeDotsVertical /></span>
  </div>

  <div className='bg-red-500 h-60  flex justify-between px-4 text-[25px] font-bold  text-white'>
     <span className='py-3' >44K (-23.6% ↓)<div>Orders</div></span>
     <span className='py-5' > <BsThreeDotsVertical /></span>
  </div>


</div>

</section>
</div>

  )
}
