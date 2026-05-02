import axios from "axios";

const apiBaseurl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/web";

/**
 * ✅ Add item to wishlist
 */
export const addToWishlistApi = async (item, token) => {
  try {
    const res = await axios.post(
      `${apiBaseurl}/wishlist/addwishlist`,
      item,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    throw new Error(error.response?.data?.message || "Failed to add to wishlist");
  }
};

/**
 * ✅ Remove item from wishlist
 */
export const removeFromWishlistApi = async (pid, token) => {
  try {
    const res = await axios.post(
      `${apiBaseurl}/wishlist/deletewishlist`,
      { pid },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data.delRes;
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    throw new Error(error.response?.data?.message || "Failed to remove from wishlist");
  }
};

/**
 * ✅ Get all wishlist items
 */
export const getWishlistApi = async (token) => {
  try {
    const res = await axios.post(
      `${apiBaseurl}/wishlist/viewwishlist`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data.wishlistData || [];
  } catch (error) {
    console.error("Error fetching wishlist:", error);
    throw new Error(error.response?.data?.message || "Failed to fetch wishlist");
  }
};

/**
 * ✅ Clear entire wishlist
 */
export const clearWishlistApi = async (token) => {
  try {
    const res = await axios.post(
      `${apiBaseurl}/wishlist/clearwishlist`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Error clearing wishlist:", error);
    throw new Error(error.response?.data?.message || "Failed to clear wishlist");
  }
};
