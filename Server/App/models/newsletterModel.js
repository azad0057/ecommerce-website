let mongoose = require('mongoose');
let newsletterSchema = new mongoose.Schema({
     
      Email:{
         required:[true,"Email Id is required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true,
       },

        Status: {
    type: Boolean,
    default: true
  }

       
    
});
let newsletterModel = mongoose.model('newsletter', newsletterSchema);
module.exports = {newsletterModel};