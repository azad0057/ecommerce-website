import React from 'react'
import ContactContent from './ContactContent'
import Breadcrumb from '../Common/Breadcrum'
import Map from './Map'

export default function page() {
    let pageName = "Contact Us"
  return (
    <>
      <Breadcrumb pageName={pageName}/>
      <Map />
      <ContactContent />
    </>
  )
}
