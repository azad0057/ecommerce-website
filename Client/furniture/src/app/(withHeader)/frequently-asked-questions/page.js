import React from 'react'
import ProductDetail from '../product-detail/[slug]/ProductDetails'
import FaqContent from './FaqContent'
import Breadcrum from '../Common/Breadcrum'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { faqData } from '@/app/api-services/homeApi';

export default async function page() {
  let pageName = "Frequently Ask Questions"
  let Faq = await faqData();
  return (
    <div>
      <Breadcrum pageName={pageName}/>
         <FaqContent Faq={Faq} />
    </div>
  )
}
