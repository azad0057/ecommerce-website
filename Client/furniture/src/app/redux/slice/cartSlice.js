import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import Cookies from 'js-cookie';

export const fetchCartData = createAsyncThunk(
  'cart/fetchCartData',
  
  async (_, { rejectWithValue }) => {
    try {
      const apiBaseurl = process.env.NEXT_PUBLIC_API_URL
      const token = Cookies.get("TOKEN")
      if (!token) throw new Error('No auth token found in cookies');

      const response = await axios
            .post(
        `${apiBaseurl}/cart/viewcart`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
           
      return response.data.cartView?? [];
     
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Error fetching cart'
      );
    }
  }
);

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cart: [],
    loading: false,
    error: null,
  },

  reducers: {
    addToCart: (state, action) => {
      const { payload } = action;
      state.cart.push(payload);
      
    },

    removeFromCart: (state, action) => {
      const { pid } = action.payload;

      state.cart = state.cart.filter((item) => item.pid !== pid);
    },

    
    updateQty: (state, action) => {
      const { pid, qty } = action.payload;
      const item = state.cart.find((item) => item.pid === pid);
      if (item) {
        item.qty = qty;
      }
    },

      clearCart: (state) => {
      state.cart = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCartData.pending, (state) => {
         
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartData.fulfilled, (state, action) => {
        
        state.loading = false;
        state.cart = action.payload; 
        
      })
      .addCase(fetchCartData.rejected, (state, action) => {
      
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addToCart, removeFromCart, updateQty,clearCart } = cartSlice.actions;
export default cartSlice.reducer;
