import React from 'react'
import ThreeSeatSofa from './3seatersofaContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Three Seater Sofa";
  return (
    <div>
        <Breadcrumb  pageName={pageName}/>
        <ThreeSeatSofa />
    </div>
  )
}
