import React from 'react'
import Breadcrumb from '../Common/Breadcrum'

import Cart from './CartContent'

export default function () {
    let pageName = "Shopping Cart"
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <Cart/>
    </div>
  )
}
