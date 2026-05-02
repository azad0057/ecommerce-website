"use client"

import React, { useState } from 'react'
import { FaRegHeart } from "react-icons/fa";
import ProductCart from '../../Common/product';

export default function SellingProducts({Selling}) {

let [ selling, setSelling] =useState(Selling.bestSelling)

  return (



    <section className=''>
      <div className='max-w-[1320px] mx-auto py-6 flex items-center p-3'>
  <h2 className='text-2xl font-bold mr-3'>Bestselling Products</h2>
  <hr className='flex-grow my-5 border-gray-300 h-1' />
</div>

    <div className='max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4'>

    



{
           selling.map((obj, index) => {
              return (
                <ProductCart
                  key={index}
                  obj={obj}
                  imagepath={Selling.staticPath}
                  link={`/product-detail/${obj.slug}`}
                />
              )
            }
            )
          }










    </div>


    </section>
  )
}
