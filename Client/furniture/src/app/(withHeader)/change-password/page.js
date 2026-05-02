import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import ChangepasswordContent from './ChangepasswordContent'

export default function page() {
  let pageName = "Change Password"
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <ChangepasswordContent />
    </div>
  )
}
