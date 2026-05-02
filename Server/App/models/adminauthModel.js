let mongoose = require('mongoose');
let adminauthSchema = new mongoose.Schema({
       adminEmail:{
         required:[true,"Email Name is required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true,
       },
       adminPassword:{
         type:String, //#ccc
         minLength:2,
         maxLength:30,
       } 
    
});
let adminauthModel = mongoose.model('admin', adminauthSchema);
module.exports = {adminauthModel};