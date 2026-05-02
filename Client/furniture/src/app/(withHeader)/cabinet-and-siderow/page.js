import React from 'react'
import CabinetandSiderowContent from './CabinetandsiderowContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
    let pageName = "Cabinet and Side Row";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <CabinetandSiderowContent />
    </div>
  )
}
