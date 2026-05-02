import Swal from "sweetalert2";
import {
  addToWishlistApi,
  removeFromWishlistApi,
  getWishlistApi,
  clearWishlistApi
} from "@/app/api-services/wishlistApi";
import {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  setWishlist,
} from "@/app/redux/slice/wishlistSlice";
import { useDispatch, useSelector } from "react-redux";



 
/**
 * ✅ Add item to wishlist (frontend + backend)
 */


export const handleAddToWishlist = async (product, dispatch, token) => {
  if (!token) {
    Swal.fire({
      icon: "warning",
      title: "Login Required",
      text: "Please login to add items to wishlist.",
    });
    return;
  }

  try {
    await addToWishlistApi(
      {
        pid: product._id,
        title: product.productName,
        price: product.salePrice,
        img: (product.staticPath && product.productImage
    ? product.staticPath + product.productImage
    : product.fullImagePath),
      },
      token
    );

    dispatch(
      addToWishlist({
        pid: product._id,
        title: product.productName,
        price: product.salePrice,
        img: (product.staticPath && product.productImage
    ? product.staticPath + product.productImage
    : product.fullImagePath),
      })
    );

    Swal.fire({
      icon: "success",
      title: "Added to Wishlist!",
      text: `${product.productName} has been added to your wishlist.`,
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    Swal.fire({
      icon: "error",
      title: "Failed!",
      text: "Something went wrong while adding to wishlist.",
    });
  }
};

/**
 * ✅ Remove item from wishlist (frontend + backend)
 */
export const handleRemoveFromWishlist = async (pid, dispatch, token) => {
  if (!token) return;

  try {
    await removeFromWishlistApi(pid, token);
    dispatch(removeFromWishlist({ pid }));

    Swal.fire({
      icon: "success",
      title: "Removed!",
      text: "Item removed from wishlist.",
      timer: 1200,
      showConfirmButton: false,
    });
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    Swal.fire({
      icon: "error",
      title: "Failed!",
      text: "Could not remove item from wishlist.",
    });
  }
};

/**
 * ✅ Load wishlist items from backend
 */
export const fetchWishlistItems = async (dispatch, token) => {
  if (!token) return;

  try {
    const wishlistData = await getWishlistApi(token);
    dispatch(setWishlist(wishlistData));
    
  } catch (error) {
    console.error("Error fetching wishlist:", error);
  }
};


export const handleClearWishlist = async (dispatch, token) => {
  if (!token) {
    Swal.fire({
      icon: "warning",
      title: "Login Required",
      text: "Please log in to clear your wishlist.",
    });
    return;
  }

  try {
    // Send request to backend to clear all wishlist items
   await clearWishlistApi(token);

    // Update Redux state
    dispatch(clearWishlist());

    // Show confirmation
    Swal.fire({
      icon: "success",
      title: "Wishlist Cleared",
      text: "All items have been removed from your wishlist.",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (err) {
    console.error("Error clearing wishlist:", err);
    Swal.fire({
      icon: "error",
      title: "Failed!",
      text: "Could not clear wishlist. Try again later.",
    });
  }
};