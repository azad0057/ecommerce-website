import React from 'react'
import WoodenSofaCumBedContent from './WoodensofabedContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Wooden Sofa Cum Bed";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <WoodenSofaCumBedContent />
    </div>
  )
}
