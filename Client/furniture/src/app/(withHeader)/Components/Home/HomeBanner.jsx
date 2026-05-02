"use client";
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HomeBanner({ getSlider }) {
  const [showSlider, setShowSlider] = useState([]);

  useEffect(() => {
    if (getSlider?.sliderData) {
      // ✅ Only first two items
      setShowSlider(getSlider.sliderData);
    }
  }, [getSlider]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  return (
    <section className="  "> 
      <Slider {...settings}>
        {showSlider.map((item, index) => (
          <div key={index} className="w-full">
            <img
              src={getSlider.staticPath + item.categoryImage}
              alt=""
              className="w-full lg:h-[600px] md:h-[400px] sm:h-[300px] h-[200px] object-cover"
            />
          </div>
        ))}
      </Slider>
    </section>
  );
}
