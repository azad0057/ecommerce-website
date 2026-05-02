const mongoose = require('mongoose');

let subsubcategorySchema = new mongoose.Schema({
  subsubcategoryName: {
    type: String,
    required: [true, "subsubcategoryModel Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
  },
  
  subsubcategoryOrder: {
    type: Number
  },

parentcategoryName:{
   type: mongoose.Schema.Types.ObjectId,
   ref: 'category'

},
subcategoryName:{
   type: mongoose.Schema.Types.ObjectId,
   ref: 'subcategory'

},

  subsubcategoryImage: {
    type: String
  },

  subsubcategoryStatus: {
    type: Boolean,
    default: true
  }
});

let subsubcategoryModel = mongoose.model('subsubcategory', subsubcategorySchema);

module.exports = { subsubcategoryModel };
