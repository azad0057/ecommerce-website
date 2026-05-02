import React from 'react'
import PrayersunitContent from './PrayersunitContent'
import Breadcrumb from '../Common/Breadcrum'

export default function page() {
    let pageName = "Prayer Units";
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <PrayersunitContent />

    </div>
  )
}
