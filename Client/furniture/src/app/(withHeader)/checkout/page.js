import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import CheckoutPage from './checkout.jsx'

export default function page() {
    let pageName = "Checkout"
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <CheckoutPage />
    </div>
  )
}
