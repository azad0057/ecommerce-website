import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import Cookies from 'js-cookie';

export const fetchWishlistData = createAsyncThunk(
  'wishlist/fetchWishlistData',
  async (_, { rejectWithValue }) => {
    try {
      const token = Cookies.get("TOKEN");
      if (!token) throw new Error('No auth token found in cookies');

      const response = await axios.post(
        'http://localhost:8000/web/wishlist/viewwishlist',
        {},
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      return response.data.wishlistData ?? [];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Error fetching wishlist'
      );
    }
  }
);

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    wishlist: [],
    loading: false,
    error: null,
  },

  reducers: {
           
           setWishlist: (state, action) => {
      state.wishlist = action.payload;
    },

    addToWishlist: (state, action) => {
      const { payload } = action;
      state.wishlist.push(payload);
    },

    removeFromWishlist: (state, action) => {
      const { pid } = action.payload;
      state.wishlist = state.wishlist.filter((item) => item.pid !== pid );
    },

      clearWishlist: (state) => {
      state.wishlist = [];
    },
    
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlistData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlistData.fulfilled, (state, action) => {
        state.loading = false;
        state.wishlist = action.payload; 
      })
      .addCase(fetchWishlistData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setWishlist, addToWishlist, removeFromWishlist,clearWishlist} = wishlistSlice.actions;
export default wishlistSlice.reducer;
