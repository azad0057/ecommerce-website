const mongoose = require('mongoose');

let testimonialSchema = new mongoose.Schema({
  Name: {
    type: String,
    required: [true, "category Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
  },

  Designation:{
   type: String
  },

    Rating:{
   type: String
  },

  Description: {
    type: String,
    required: [true, "Description is required"],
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

let testimonialModel = mongoose.model('testimonial', testimonialSchema);

module.exports = { testimonialModel };