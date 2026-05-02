"use client";
import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useParams } from "next/navigation";
import { allproductApi } from "@/app/api-services/homeApi";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart, updateQty } from "@/app/redux/slice/cartSlice";
import axios, { all } from "axios";
import Swal from "sweetalert2";
import { handleAddToWishlist } from "@/app/commonFunction/wishlistCommon";
import { allproductDetailApi } from "@/app/api-services/productApi";

// ✅ Custom arrow components
const PrevArrow = ({ onClick }) => (
  <FaArrowLeft
    onClick={onClick}
    className="text-black text-xl cursor-pointer hover:text-[#b5896c]"
  />
);

const NextArrow = ({ onClick }) => (
  <FaArrowRight
    onClick={onClick}
    className="text-black text-xl cursor-pointer hover:text-[#b5896c]"
  />
);

export default function ProductDetailPage({ slug }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [nav1, setNav1] = useState(null);
  const [nav2, setNav2] = useState(null);
  const sliderRef1 = useRef(null);
  const sliderRef2 = useRef(null);
  const [qty, setQty] = useState(1);

  const dispatch = useDispatch();
  const token = useSelector((store) => store.myUser.token);
  const cart = useSelector((state) => state.myCart.cart);
  const itemInCart = cart.find((item) => item.id === id);
  const wishlist = useSelector((store) => store.myWishlist.wishlist);
    const isInWishlist = wishlist.find((item) => item.pid === product._id);
  

  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;
 

  // ✅ Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await allproductDetailApi(slug);
        const mergedProduct = {
          ...data.productData,
          staticPath: data.staticPath,
        };
        setProduct(mergedProduct);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    if (slug) fetchProduct();
  }, [slug]);

  useEffect(() => {
    setNav1(sliderRef1.current);
    setNav2(sliderRef2.current);

  }, []);





  if (!product) {
    return (
      <div className="text-center text-lg py-20 font-semibold">
        Loading product details...
      </div>
    );
  }

  const allImages = [
    product.staticPath + product.productImage,
    product.staticPath + product.backImage,
    ...(product.productGallery || []).map((img) => product.staticPath + img),
  ].filter(Boolean);

  // ✅ Add to cart
  const handleAddToCart =  () => {
    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please log in before adding to cart.",
      });
      return;
    }

    try {
      const cartItem = {
        pid: product._id,
        title: product.productName,
        price: product.salePrice,
        img: product.staticPath + product.productImage,
        qty: 1
      };

      axios.post(
        `${apiBaseurl}/cart/addtocart`,
        { pid: product._id,
        title: product.productName,
        price: product.salePrice,
        img: product.staticPath + product.productImage, qty },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      dispatch(addToCart(cartItem));

      Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: `${product.productName} has been added to your cart.`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error("Error adding to cart:", err);
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: "Could not add to cart.",
      });
    }
  };

  // ✅ Remove from cart
  const handleRemoveFromCart = () => {
    dispatch(removeFromCart({ pid: product._id }));
    Swal.fire({
      icon: "success",
      title: "Removed!",
      text: `${product.productName} removed from cart.`,
      timer: 1200,
      showConfirmButton: false,
    });
  };

  // ✅ Update Quantity
  const handleQtyChange = async (newQty) => {
  if (newQty < 1) return;
  setQty(newQty);

  if (!token) {
    Swal.fire({
      icon: "warning",
      title: "Login Required",
      text: "Please log in to update your cart.",
    });
    return;
  }

  try {
    const res = await axios.post(
      `${apiBaseurl}/cart/updateqty`,
      {
        pid: product._id,
        qty: newQty,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        
      }
    );

    if (res.data.success) {
      dispatch(updateQty({ pid: product._id, qty: newQty }));
    } else {
      Swal.fire({
        icon: "error",
        title: "Update Failed!",
        text: res.data.message || "Unable to update quantity.",
      });
    }
  } catch (err) {
    console.error("Error updating quantity:", err);
    Swal.fire({
      icon: "error",
      title: "Failed to Update!",
      text: "Something went wrong while updating quantity.",
    });
  }
};


  const mainSliderSettings = {
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const thumbSliderSettings = {
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    slidesToShow: 3,
    swipeToSlide: true,
    focusOnSelect: true,
    infinite: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* ✅ Left Side - Image Slider */}
      <div className="slider-container">
        <Slider {...mainSliderSettings} asNavFor={nav2} ref={sliderRef1}>
          {allImages.map((img, i) => (
            <div key={i}>
              <img
                src={img}
                alt={`Product ${i}`}
                className="w-full h-auto rounded-lg shadow-lg object-cover"
              />
            </div>
          ))}
        </Slider>

        <Slider {...thumbSliderSettings} asNavFor={nav1} ref={sliderRef2} className="mt-4">
          {allImages.map((img, i) => (
            <div key={i} className="p-2">
              <img
                src={img}
                alt={`Thumb ${i}`}
                className="w-24 h-24 object-cover border-2 border-gray-200 rounded-md cursor-pointer hover:border-[#b5896c] mx-auto"
              />
            </div>
          ))}
        </Slider>
      </div>

      {/* ✅ Right Side - Product Details */}
      <div>
        <h1 className="text-3xl font-bold mb-2">{product.productName}</h1>

        <div className="mb-4">
          <span className="text-gray-500 line-through mr-3">
            Rs. {product.actualPrice}
          </span>
          <span className="text-2xl font-semibold text-red-600">
            Rs. {product.salePrice}
          </span>
        </div>

        <p className="text-gray-700 mb-6">{product.productDesc}</p>

        {/* ✅ Quantity Selector */}
        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={() => handleQtyChange(qty - 1)}
            className="px-3 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            -
          </button>
          <span className="font-semibold text-lg">{qty}</span>
          <button
            onClick={() => handleQtyChange(qty + 1)}
            className="px-3 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            +
          </button>
        </div>
        <div>
 <button
  onClick={() => handleAddToWishlist(product, dispatch, token)}
  className="flex items-center justify-center w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-100"
>
  {isInWishlist ? <FaHeart color="red" /> : <FaRegHeart />}
</button>


        </div>

        {itemInCart ? (
          <button
            onClick={handleRemoveFromCart}
            className="bg-gray-400 w-[50%] text-white px-6 py-3 rounded-md hover:bg-gray-500 mb-6"
          >
            Remove From Cart
          </button>
        ) : (
          <button
            onClick={handleAddToCart}
            className="bg-[#b5896c] w-[50%] text-white px-6 py-3 rounded-md hover:bg-[#9a735b] mb-6"
          >
            Add To Cart
          </button>
        )}

        {/* ✅ Product Info */}
        <ul className="space-y-2 text-gray-700">
          <li>
            <span className="font-semibold">Category:</span>{" "}
            {product.parentcategoryName?.categoryName || "N/A"}
          </li>
          <li>
            <span className="font-semibold">Subcategory:</span>{" "}
            {product.subcategoryName?.subcategoryName || "N/A"}
          </li>
          <li>
            <span className="font-semibold">Color:</span>{" "}
            {product.productColor?.length > 0
              ? product.productColor.map((c) => c.colorName).join(", ")
              : "N/A"}
          </li>
          <li>
            <span className="font-semibold">Material:</span>{" "}
            {product.productMaterial && product.productMaterial.length > 0
              ? product.productMaterial.map((m) => m.materialName).join(", ")
              : "N/A"}
          </li>
          <li>
            <span className="font-semibold">In Stock:</span>{" "}
            {product.inStocks ?? "N/A"}
          </li>
          <li>
            <span className="font-semibold">Best Selling:</span>{" "}
            {product.bestSelling ? "Yes" : "No"}
          </li>
          <li>
            <span className="font-semibold">Top Rated:</span>{" "}
            {product.topRated ? "Yes" : "No"}
          </li>
        </ul>
      </div>
    </div>
  );
}
