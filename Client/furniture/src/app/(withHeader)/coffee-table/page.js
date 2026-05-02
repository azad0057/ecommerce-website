import React from 'react'
import CoffeeTableContent from './CoffeetableContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
    let pageName = "Coffee Table";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <CoffeeTableContent />
    </div>
  )
}
