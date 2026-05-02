import { addToCart, removeFromCart, updateQty } from "@/app/redux/slice/cartSlice";
import Link from "next/link";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import Swal from "sweetalert2";
import { handleAddToWishlist } from "@/app/commonFunction/wishlistCommon";


export default function ProductCart({ obj, imagepath, link }) {
  const dispatch = useDispatch();
  const cart = useSelector((store) => store.myCart.cart);
  const wishlist = useSelector((store) => store.myWishlist.wishlist);
  const isInWishlist = wishlist.find((item) => item.pid === obj._id);

  const token = useSelector((store) => store.myUser.token);
  const apiBaseurl = process.env.NEXT_PUBLIC_API_URL;

  const chkItemInCart = cart.find((item) => item.pid === obj._id);


  const addCart = () => {
    if (chkItemInCart) {
      Swal.fire({
        icon: "info",
        title: "Already in Cart!",
        text: `${obj.productName} is already added to your cart.`,
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    const cartObj = {
      pid: obj._id,
      title: obj.productName,
      img: imagepath + obj.productImage,
      qty: 1,
      price: obj.salePrice,
    };

    axios
      .post(`${apiBaseurl}/cart/addtocart`, cartObj, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => res.data)
      .then(() => {
        dispatch(addToCart(cartObj));
        Swal.fire({
          icon: "success",
          title: "Added to Cart!",
          text: `${obj.productName} has been added to your cart.`,
          timer: 1500,
          showConfirmButton: false,
        });
      })
      .catch((err) => {
        console.error("Error adding to cart:", err.message || err);
        Swal.fire({
          icon: "error",
          title: "Failed to Add!",
          text: "Something went wrong while adding to cart.",
        });
      });
  };

  const deleteCart = () => {
    Swal.fire({
      title: "Remove Item?",
      text: "Do you really want to remove this product from your cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, remove it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(removeFromCart({ pid: obj._id }));
        axios
          .post(
            `${apiBaseurl}/cart/delete`,
            { pid: obj._id },
            { headers: { Authorization: `Bearer ${token}` } }
          )
          .catch((err) => console.error("Error removing item:", err));

        Swal.fire({
          icon: "success",
          title: "Removed!",
          text: `${obj.productName} has been removed from your cart.`,
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  const changeQty = (action) => {
    if (!chkItemInCart) return;

    let newQty = chkItemInCart.qty;
    if (action === "increase") newQty += 1;
    else if (action === "decrease") newQty -= 1;

    if (newQty <= 0) {
      deleteCart();
      return;
    }

    // Update backend
    axios
      .post(
        `${apiBaseurl}/cart/updateqty`,
        { pid: obj._id, qty: newQty },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => {
        dispatch(updateQty({ pid: obj._id, qty: newQty }));
      })
      .catch((err) => {
        console.error("Error updating quantity:", err);
        Swal.fire({
          icon: "error",
          title: "Failed to Update!",
          text: "Something went wrong while updating quantity.",
        });
      });
  };

  return (
    <div className="max-w-sm bg-white rounded-sm border border-gray-200 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
      <Link href={`/product-detail/${obj.slug}`}>
        <img
          src={imagepath + obj.productImage}
          alt="Product"
          className="w-full cursor-pointer"
        />
      </Link>

      <div className="p-4 text-center">
        <p className="text-gray-500 text-sm">{obj.productName}</p>
        <h2 className="text-xl font-bold text-gray-800 mt-4">
          {obj.productName}
        </h2>
        <hr className="my-4 mx-auto border-gray-300 w-50" />
        <div className="my-6 flex justify-center items-center gap-2">
          <span className="text-gray-400 line-through">
            Rs. {obj.actualPrice}
          </span>
          <span className="text-[#c19a7c] font-semibold">
            Rs. {obj.salePrice}
          </span>
        </div>

        <div className="mb-3 flex justify-center gap-2 items-center">
        <button
   onClick={() => handleAddToWishlist(
    {
      ...obj,
      fullImagePath: imagepath + obj.productImage, // 👈 add full image path here
    },
    dispatch,
    token
  )}
  className="flex items-center justify-center w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-100"
>
  {isInWishlist ? <FaHeart color="red" /> : <FaRegHeart />}
</button>


          {/* ✅ Cart Button Section */}
          {chkItemInCart ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeQty("decrease")}
                className="w-8 h-8 border border-gray-300 rounded-md hover:bg-gray-100"
              >
                −
              </button>
              <span className="px-3 font-bold text-gray-800">
                {chkItemInCart.qty}
              </span>
              <button
                onClick={() => changeQty("increase")}
                className="w-8 h-8 border border-gray-300 rounded-md hover:bg-gray-100"
              >
                +
              </button>

              <button
                onClick={deleteCart}
                className="ml-2 px-3 py-2 text-white bg-gray-700 border border-gray-300 rounded-md hover:bg-gray-500"
              >
                Remove
              </button>
            </div>
          ) : (
            <button
              onClick={addCart}
              className="flex-1 px-4 py-2 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200"
            >
              Add To Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
