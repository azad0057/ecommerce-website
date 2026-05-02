const mongoose = require('mongoose');

let whychooseSchema = new mongoose.Schema({
  titleName: {
    type: String,
    required: [true, "category Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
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

let whychooseModel = mongoose.model('whychoose', whychooseSchema);

module.exports = { whychooseModel };