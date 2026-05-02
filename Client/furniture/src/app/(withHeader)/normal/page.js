import React from 'react'
import NormalContent from './NormalContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Normal";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <NormalContent/>

    </div>
  )
}
