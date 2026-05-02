import React from 'react'
import WoodenSofaSetContent from './WoodenSofasetContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Wooden Sofa Set";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <WoodenSofaSetContent />
    </div>
  )
}
