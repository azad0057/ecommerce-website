const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  
      pid: String,
      title: String,
      price: Number,
      img: String,
   
});

let wishlistModel = mongoose.model('wishlist', wishlistSchema);

module.exports = { wishlistModel };
