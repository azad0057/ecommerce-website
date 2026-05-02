import React from 'react'
import LsafeSofaContent from './LsafeSofaContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
    let pageName = "L-Shape Sofa";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <LsafeSofaContent />
    </div>
  )
}
