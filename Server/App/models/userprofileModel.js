let mongoose = require('mongoose');





const addressSchema = new mongoose.Schema({
  fullName: { type: String, minLength: 2, maxLength: 30 },
  phone: { type: String, minLength: 2, maxLength: 30 },
  email: { type: String, minLength: 2, maxLength: 30 },
  city: { type: String, minLength: 2, maxLength: 30 },
  address: { type: String },
  zip: { type: String },
}, { _id: false });










let userprofileSchema = new mongoose.Schema({




     profileType:{
         type:String,
         minLength:2,
         maxLength:30,
  
       },

          fullName:{
         type:String,
         minLength:2,
         maxLength:30
       
       },
       phone:{
         type:String,
         minLength:2,
         maxLength:30
       
       },
      email:{
        type:String,
         minLength:2,
         maxLength:30,
       
       },

    city:{
        type:String,
         minLength:2,
         maxLength:30,
       
       },
         address:{
        type:String,
     
       
       },

    billing: addressSchema,
  shipping: addressSchema,   

    
    
});
let userprofileModel = mongoose.model('userprofile', userprofileSchema);
module.exports = {userprofileModel};