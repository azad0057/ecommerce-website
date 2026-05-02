import React from "react";
import ProductDetailPage from "./ProductDetails";
import { allproductDetailApi } from "../../../api-services/productApi";

export default async function Page(props) {
  const params = await props.params; // ✔ required when async
  const { slug } = params;

  // 👉 Optional: Fetch product detail if needed (SSR)
  const productData = await allproductDetailApi(slug);



  return (
    <div>
      {/* Pass slug to product detail component */}
      <ProductDetailPage slug={slug} />
    </div>
  );
}
