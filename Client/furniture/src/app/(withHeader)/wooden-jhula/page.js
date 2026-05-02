import React from 'react'
import WoodenjhulaContent from './WoodenjhulaContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Wooden Jhula";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <WoodenjhulaContent />
    </div>
  )
}
