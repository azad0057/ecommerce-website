import React from 'react'
import ShoeracksContent from './ShoeracksContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Shoe Racks";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <ShoeracksContent />

    </div>
  )
}
