import Link from 'next/link'
import React from 'react'

export default function Breadcrumb({pageName}) {
  return (
    <div className='py-2  border-b-2 border-gray-300 mx-auto max-w-[1320px] mb-5'>
        <h1 className='text-center font-bold text-[35px] hover:text-[#c49a82]'>{pageName}</h1>
        <div className='text-center'>  <span className='text-bold text-[20px]'> <Link href={'/'}>Home </Link></span>  {">"} <span className='text-[20px] hover:text-black text-[#c49a82]'>{pageName}</span> </div>

    </div>
  )
}