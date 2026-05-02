import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import Wishlist from './Wishlist'

export default function page() {
  let pageName = "Wishlist"
    return (
    <div>
<Breadcrumb pageName={pageName}/>
<Wishlist/>

    </div>
  )
}
