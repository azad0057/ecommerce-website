let mongoose = require('mongoose');
let colourSchema = new mongoose.Schema({
       colorName:{
         required:[true,"Color Name is required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true,
       },
       colorCode:{
         type:String, //#ccc
         minLength:2,
         maxLength:30,
       } ,
       colorOrder:Number,
       colorStatus:{
        type:Boolean,
        default:true
       }
    
});
let colourModel = mongoose.model('color', colourSchema);
module.exports = {colourModel};