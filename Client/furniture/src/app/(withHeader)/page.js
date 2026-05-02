import React from "react";







import ProductDetail from "./product-detail/[slug]/ProductDetails"

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { bestSellingApi, categoryApi, productApi, reviewData, sliderData, whychooseData } from "../api-services/homeApi";
import Arrival from "./Components/Home/Arrival";
import SellingProducts from "./Components/Home/SellingProducts";
import HomeBanner from "./Components/Home/HomeBanner";
import HomeCollection from "./Components/Home/HomeCollection";
import HomeMiddleBanner from "./Components/Home/HomeMiddleBanner";
import Newsletters from "./Components/Home/Newsletters";
import Review from "./Components/Home/Review";
import UniqueSelling from "./Components/Home/UniqueSelling";
import { getProductbyType, getProductType } from "../api-services/productApi";




export default async function Home() {
  const categoryData = await categoryApi();
  const getProductData = await productApi(categoryData[0]._id);
  const Selling =await bestSellingApi()
  const getReview = await reviewData();
  const getWhychoose = await whychooseData(); 
  const getSlider = await sliderData();
  const getProductTypeData = await getProductType();
  const getProductbyTypeData = await getProductbyType(getProductTypeData[0].productType);
 
  return (
  <div className=""> 
  <HomeBanner getSlider={getSlider} />
  <HomeCollection />
  <Arrival categoryData ={categoryData} getProductData={getProductData} getProductTypeData={getProductTypeData} getProductbyTypeData={getProductbyTypeData} />
  <HomeMiddleBanner />
  <SellingProducts Selling={Selling} />
  < UniqueSelling getWhychoose= {getWhychoose} />
  
  <Review getReview={getReview} />
  
  <Newsletters />
  </div>
  );
}
