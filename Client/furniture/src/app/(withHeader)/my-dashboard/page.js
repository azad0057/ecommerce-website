import React from 'react'
import Dashboard from './Dashboard'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "My Dashboard"
  return (
    <>
        <Breadcrumb pageName={pageName} />
         <Dashboard />
        </>
  )
}
