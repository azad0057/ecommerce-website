import React from 'react'
import NestoftableContent from './NestoftableContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
    let pageName = "Nest of Table";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <NestoftableContent />
    </div>
  )
}
