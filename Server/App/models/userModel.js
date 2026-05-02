let mongoose = require('mongoose');
let userSchema = new mongoose.Schema({
       name:{
         type:String,
         minLength:2,
         maxLength:30,
  
       },
       phone:{
         type:String,
         minLength:2,
         maxLength:30
       
       },
      email:{
         required:[true,"Email Id is required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true,
       },

       

       password:{
        type: String,
        
       },

           Status: {
    type: Boolean,
    default: true
  }
    
});
let userModel = mongoose.model('user', userSchema);
module.exports = {userModel};