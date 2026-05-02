

import React from 'react'
import Breadcrumb from '../Common/Breadcrum'
import AboutContent from './AboutContent'

import Review from '../Components/Home/Review'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { reviewData, whychooseData } from '@/app/api-services/homeApi'

import WhyChoose from './WhyChoose';


export default async function Aboutus() {
   const getReview = await reviewData();
   const getWhychoose = await whychooseData();
    let pageName="About Us"
  //About Page Small Compontents
  return (
    <div>
        <Breadcrumb pageName={pageName}/>
        <AboutContent />
         < WhyChoose getWhychoose= {getWhychoose} />
        <Review getReview={getReview} />

    </div>
    
  )
}