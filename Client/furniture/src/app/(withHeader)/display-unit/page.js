import React from 'react'
import DisplayUnitContent from './DisplayunitContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
    let pageName = "Display Unit";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <DisplayUnitContent />
    </div>
  )
}
