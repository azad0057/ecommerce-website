import React from 'react'
import OneSeatSofa from './OneseatsofaContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'
import AsideContent from '../Common/AsideContent.jsx'

export default function Page() {
    let pageName = "One Seater Sofa";
  return (
    <>
    <Breadcrumb pageName={pageName} />
    <OneSeatSofa />
    </>
  )
}
