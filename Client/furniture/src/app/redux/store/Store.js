import { configureStore } from "@reduxjs/toolkit";
import  cartSlice  from "../slice/cartSlice";
import  counterSlice  from "../slice/counterSlice";
import userSlice  from "../slice/userSlice";
import  wishlistSlice  from "../slice/wishlistSlice";



export let store = configureStore({

    reducer: {

         myCounter: counterSlice,
         myCart: cartSlice,
         myUser: userSlice,
         myWishlist: wishlistSlice

    }





})