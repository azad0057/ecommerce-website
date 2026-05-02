const mongoose = require('mongoose');

let sliderSchema = new mongoose.Schema({
  titleName: {
    type: String,
    required: [true, "Title Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
  },


  Order: {
    type: Number
  },

   categoryImage: {
    type: String
  },

  Status: {
    type: Boolean,
    default: true
  }
});

let sliderModel = mongoose.model('slider', sliderSchema);

module.exports = {sliderModel };