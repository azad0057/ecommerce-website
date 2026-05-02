const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
    
userId:{
   type: mongoose.Schema.Types.ObjectId,
   ref: "user"
},

productId: String,
productQty: String,
productImg: String,
productPrice: String,
title: String















});


const cartModel = mongoose.model("cart", cartSchema);

module.exports = { cartModel };
