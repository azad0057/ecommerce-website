import React from 'react'
import MyprofileContent from './MyprofileContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "My Profile"
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <MyprofileContent />
    </div>
  )
}
