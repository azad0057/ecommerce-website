let mongoose = require("mongoose")

let productSchema = new mongoose.Schema(
    {
        productName: {
            required: [true, 'category Name Is required'], //T-Shirts
            type: String,
            minLength: 2,
            maxLength: 30,
            unique: true,
        },
        parentcategoryName:{
           type: mongoose.Schema.Types.ObjectId,
           ref: 'category'
        
        },
        subcategoryName:{
           type: mongoose.Schema.Types.ObjectId,
           ref: 'subcategory'
        
        },
        subsubcategoryName: { //Topwear
            type: mongoose.Schema.Types.ObjectId, //Obejct Id Men ->Object Id
            ref: 'subsubcategory'
        },
        productMaterial: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'material'
            }
        ],
        productColor: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'color'
            }
        ],
        productType: {
            type: String,
            enum: ['Featured', 'New Arrivals', 'Onsale']
        },

        productImage: String,
        backImage: String,
        productGallery: Object,
        bestSelling: Boolean,
        topRated: Boolean,
        upSell: Boolean,
        actualPrice: Number,
        salePrice: Number,
        inStocks: Number,
        productOrder: Number,
        productDesc: String,
        slug: String,
        productStatus: {
            type: Boolean,
            default: true
        }
    }
)
let productModel = mongoose.model("product", productSchema)
module.exports = { productModel }