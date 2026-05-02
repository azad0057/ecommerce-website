import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import CoffeeTableSetContent from './CoffeetableContent.jsx'

export default function page() {
    let pageName = "Coffee Table Set";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <CoffeeTableSetContent />
        
    </div>
  )
}
