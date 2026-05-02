const mongoose = require('mongoose');

let subcategorySchema = new mongoose.Schema({
  subcategoryName: {
    type: String,
    required: [true, "subcategory Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
  },
  
  subcategoryOrder: {
    type: Number
  },

parentcategoryName:{
   type: mongoose.Schema.Types.ObjectId,
   ref: 'category'

},

  subcategoryImage: {
    type: String
  },

  subcategoryStatus: {
    type: Boolean,
    default: true
  }
});

let subcategoryModel = mongoose.model('subcategory', subcategorySchema);

module.exports = { subcategoryModel };
