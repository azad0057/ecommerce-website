let mongoose = require('mongoose');
let companyprofileSchema = new mongoose.Schema({

companyName: {
    type: String
  },
  email: {
    type: String
  },
  phone: {
    type: String
  },
  address: {
    type: String
  },
  mapUrl: {
    type: String
  }, 
  facebook: {
    type: String
  },
  twitter: {
    type: String
  },
  instagram: {
    type: String
  },
  linkedin: {
    type: String
  },
  companyImage: {
    type: String
  }
      

    
    
});
let companyprofileModel = mongoose.model('companyprofile', companyprofileSchema);
module.exports = {companyprofileModel};