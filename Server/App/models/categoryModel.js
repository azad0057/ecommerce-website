const mongoose = require('mongoose');

let categorySchema = new mongoose.Schema({
  categoryName: {
    type: String,
    required: [true, "category Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
  },
  
  categoryOrder: {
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

let categoryModel = mongoose.model('category', categorySchema);

module.exports = { categoryModel };
