import React from 'react'
import SideandtableContent from './SideandtableContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Side And Table";
  return (
    <div>
      <Breadcrumb pageName={pageName}/>
      <SideandtableContent />
    </div>
  )
}
