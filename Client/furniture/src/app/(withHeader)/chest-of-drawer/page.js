import React from 'react'
import ChestofdrawerContent from './ChestofdrawerContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
    let pageName = "Chest of Drawer";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <ChestofdrawerContent />
    </div>
  )
}
