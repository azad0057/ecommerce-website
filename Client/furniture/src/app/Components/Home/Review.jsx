

import React from 'react'
import Slider from "react-slick";
import { FaStar } from "react-icons/fa6";

export default function Review() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <section>
      <div className="max-w-[1320px] mx-auto text-center py-10">
        <Slider {...settings} className='review-slider'>
          
          {/* Slide 1 */}
          <div className="flex flex-col justify-center items-center px-6">
            <h3 className="text-2xl font-bold mb-4">What Our Customers Say?</h3>
            <p className=" lg:px-[80px] text-gray-600 mb-4">
              These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!
            </p>
            <img
              src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg"
              alt="Customer"
              className="mx-auto rounded-full w-24 h-24 object-cover"
            />
            <h2 className="text-xl font-bold mt-4">John Doe</h2>
            <p className="text-gray-400">CEO, Example Company</p>
            <div className="flex justify-center my-2">
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
            </div>
          </div>

          {/* Slide 2 */}
          <div className="flex flex-col justify-center items-center px-6">
            <h3 className="text-2xl font-bold mb-4">What Our Customers Say?</h3>
            <p className=" lg:px-[80px] text-gray-600 mb-4">
              These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!
            </p>
            <img
              src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg"
              alt="Customer"
              className="mx-auto rounded-full w-24 h-24 object-cover"
            />
            <h2 className="text-xl font-bold mt-4">John Doe</h2>
            <p className="text-gray-400">CEO, Example Company</p>
            <div className="flex justify-center  my-2">
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
            </div>
          </div>

          {/* Slide 3 */}
          <div className="flex flex-col justify-center items-center px-6">
            <h3 className="text-2xl font-bold mb-4">What Our Customers Say?</h3>
          <p className=" lg:px-[80px] text-gray-600 mb-4">
              These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!
            </p>
            <img
              src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg"
              alt="Customer"
              className="mx-auto rounded-full w-24 h-24 object-cover my-3"
            />
            <h2 className="text-xl font-bold mt-4">John Doe</h2>
            <p className="text-gray-400 ">CEO, Example Company</p>
            <div className="flex justify-center my-2">
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
            </div>
          </div>

        </Slider>
      </div>
      
    </section>
  );
}
