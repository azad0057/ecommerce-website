import React from 'react'
import BookshelvesContent from './BookshelvesContent.jsx'
import Breadcrumb from '../Common/Breadcrum.jsx'

export default function page() {
  let pageName = "Bookshelves";
  return (
    <div>
        <Breadcrumb pageName={pageName} />
        <BookshelvesContent />
    </div>
  )
}
