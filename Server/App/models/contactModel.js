let mongoose = require('mongoose');
let contactSchema = new mongoose.Schema({
       Name:{
         type:String,
         minLength:2,
         maxLength:30  
       },
       Phone:{
         required:[true,"Phone Number is required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true,
       },
      Email:{
         required:[true,"Email Id is required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true,
       },

       Subject:{
        type: String,
        
       },

       

      Message:{
        type: String,
        
       },
       Status:{
        type:Boolean,
        default:true
       }
    
});
let contactModel = mongoose.model('contact', contactSchema);
module.exports = {contactModel};