let mongoose = require('mongoose');
let profileSchema = new mongoose.Schema({




       userName:{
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
        type:String,
         minLength:2,
         maxLength:30,
       
       },

        categoryImage: {
    type: String
  },

       

    
    
});
let profileModel = mongoose.model('profile', profileSchema);
module.exports = {profileModel};