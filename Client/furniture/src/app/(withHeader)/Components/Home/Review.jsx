"use client";
import React, { useEffect, useState } from 'react'
import { FaStar } from "react-icons/fa6";
const Slider = require('react-slick').default;

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Review({getReview}) {

let [showReview, setShowReview] = useState([])

useEffect(() => {
    if (getReview?.reviewData) {
      setShowReview(getReview.reviewData);
    }
  }, [getReview]);


  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <section className=''>
      <div className="max-w-[1320px] mx-auto text-center py-10">
        <Slider {...settings} className='review-slider'>
          
          {/* Slide 1 */}

          

{showReview.map((Item, index) => (
  <div key={index} className="flex flex-col justify-center items-center px-6">
    <h3 className="text-2xl font-bold mb-4">What Our Customers Say?</h3>
    <p className="lg:px-[80px] text-gray-600 mb-4">{Item.Description}</p>
    <img
      src={getReview.staticPath + Item.categoryImage}
      alt="Customer"
      className="mx-auto rounded-full w-24 h-24 object-cover"
    />
    <h2 className="text-xl font-bold mt-4">{Item.name}</h2>
    <p className="text-gray-400">{Item.Designation}</p>
    <div className="flex justify-center my-2">
      {[...Array(5)].map((_, i) => (
        <FaStar key={i} className="text-yellow-500" />
      ))}
    </div>
  </div>
))}


           
          


        </Slider>
      </div>
      
    </section>
  );
}
