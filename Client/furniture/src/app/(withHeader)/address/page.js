import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import AddressContent from './AddressContent'

export default function page() {
    let pageName = "My Address"
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <AddressContent />
        
        </div>
  )
}
