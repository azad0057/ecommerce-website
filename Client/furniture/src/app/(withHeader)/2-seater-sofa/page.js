
import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import TwoSeatSofa from './2seatsofa.jsx'

export default function page() {
  let pageName = "Two Seater Sofa";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <TwoSeatSofa />
    </div>
  )
}
