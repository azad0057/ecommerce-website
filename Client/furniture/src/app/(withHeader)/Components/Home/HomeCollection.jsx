import React from 'react'

export default function HomeCollection() {
  return (
    <section className='' >
        <div className='max-w-[1320px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 py-6'>
           <div className='relative group overflow-hidden transform transition-translate-y-4 duration-500 ease-in-out 
            hover:-translate-y-4'>
            <img  className='group-hover:scale-115 duration-200' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/124ad5ba-005d-4b47-a707-a9a87033833a-1670180400.webp"  alt="" />
            <div className='absolute top-10 left-6'> 

                <p className='text-sm'>Design Creative</p>
            <h1 className='text-[25px] font-bold'>Chair Collection</h1>
            </div>
            
           </div>

<div className='relative group overflow-hidden transform transition-translate-y-4 duration-500 ease-in-out 
            hover:-translate-y-4'>
            <img className='group-hover:scale-115 duration-200 ' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/0d588bec-d9a0-4645-8e7a-b49ef67b34be-1670180400.webp" alt="" />
            <div className='absolute top-10 left-6'> 

            <p className='text-sm'>Bestselling Products</p>
            <h1 className='text-[25px] font-bold'>Chair Collection</h1>
            </div>
            
           </div>


           <div className='relative group overflow-hidden transform transition-translate-y-4 duration-500 ease-in-out 
            hover:-translate-y-4'>
            <img className='group-hover:scale-115 duration-200' src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/home-page/124ad5ba-005d-4b47-a707-a9a87033833a-1670180400.webp" alt="" />
            <div className='absolute top-10 left-6'> 

                <p className='text-sm'>Onsale Products</p>
            <h1 className='text-[25px] font-bold'>Chair Collection</h1>
            </div>
            
           </div>
        </div>
    </section>
  )
}
