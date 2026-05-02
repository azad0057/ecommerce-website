import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import Order from './Order'

export default function page() {
    let pageName = "My Orders"
  return (
    <div>
        <Breadcrumb pageName={pageName} />
    <Order />

    </div>
  )
}
