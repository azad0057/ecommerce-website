let mongoose = require("mongoose")
let countrySchema = new mongoose.Schema({
    countryName:{
        required:[true, "Country Name is Required"],
         type:String,
         minLength:2,
         maxLength:30,
         unique:true
    },

    countryOrder:{
        type:Number     

    },

    countryStatus:{
        type:Boolean,
        default:true
             

    }

})
let countryModel = mongoose.model("country", countrySchema);
module.exports = {countryModel};