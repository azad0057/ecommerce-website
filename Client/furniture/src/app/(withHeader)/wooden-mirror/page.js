import React from 'react'
import WoodenMirrorContent from './WoodenMirrorContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Wooden Mirror";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <WoodenMirrorContent />
    </div>
  )
}
