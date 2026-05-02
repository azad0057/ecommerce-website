const mongoose = require('mongoose');

let materialSchema = new mongoose.Schema({
  materialName: {
    type: String,
    required: [true, "Material Name is required"],
    minLength: 2,
    maxLength: 30,
    unique: true
  },
  materialOrder: {
    type: Number
  },
  materialStatus: {
    type: Boolean,
    default: true
  }
});

let materialModel = mongoose.model('material', materialSchema);

module.exports = { materialModel };
