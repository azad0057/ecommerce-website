
import React from 'react'
import CategoryDetails from './CategoryDetails'
import SortBar from '../Common/SortBar'
import Categories from '../Common/AsideContent'
import { getCategory, getColour, getMaterial, getProductType } from '@/app/api-services/productApi'

export default async function page() {

    let getProductbyTypeData = await getProductType();

    let getcategoryData = await getCategory();
    let colourData = await getColour();
    let materialData = await getMaterial();
  return (
   <section className="flex flex-col-reverse lg:flex-row max-w-full mx-auto gap-4 my-8 px-2">

  {/* Sidebar */}
  <aside className="w-full lg:w-[400px]">
    <Categories getcategoryData={getcategoryData} colourData={colourData} materialData={materialData} />
  </aside>

  {/* Main Content */}
  <div className="w-full">
    <div className="w-full mx-auto">
      <SortBar />
    </div>

    <div className="w-full grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 gap-6">
      <CategoryDetails getProductbyTypeData={getProductbyTypeData} />
    </div>
  </div>

</section>

  )
}
