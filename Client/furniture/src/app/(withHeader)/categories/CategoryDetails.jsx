
"use client"
import React, { useState } from 'react'
import ProductCart from '../Common/product'

export default function CategoryDetails( {getProductbyTypeData}) {

    let [ productType, setProductType] =useState(getProductbyTypeData.productbyType ?? [])
  return (
    <div>
         {
                productType.map((obj, index) => {
                  return (
                    <ProductCart
                      key={index}
                      obj={obj}
                      imagepath={getProductbyTypeData.staticPath}
                      link={`/categories/${obj.slug}`}
                    />
                  )
                }
                )
              }
              </div>
  )
}
