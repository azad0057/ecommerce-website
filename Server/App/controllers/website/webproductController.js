const { categoryModel } = require("../../models/categoryModel");
const { colourModel } = require("../../models/colourModels");
const { materialModel } = require("../../models/materialModel");
const { productModel } = require("../../models/productModel");
const { subcategoryModel } = require("../../models/subcategoryModel");



let productDetails=async (req,res)=>{
    let {slug}=req.params
    let productData=await productModel.findOne({slug:slug})
     .populate("parentcategoryName", "categoryName") 
      .populate("subcategoryName", "subcategoryName")
      .populate("subsubcategoryName", "subsubcategoryName")
      .populate("productMaterial", "materialName")
      .populate("productColor", "colorName");
let resObj = {
 Status:1,
 productData,
 staticPath:process.env.PRODUCTIMAGEPATH,

}

res.send(resObj)

}


let getCategory = async(req,res)=>{



let categoryData = await categoryModel.find({ Status:true})
let subcategoryData = await subcategoryModel.find({ subcategoryStatus:true}).populate("parentcategoryName", "categoryName") 
let resObj = {
 Status:1,
 categoryData,
 subcategoryData

}

res.send(resObj)

}

let getProductType = async(req,res)=>{
    



let productTypeData = await productModel.find({productStatus: true }).select('productType')

let resObj = {
 Status:1,
 productTypeData

}

res.send(resObj)

}

let getProductbyType = async(req,res)=>{
  let  {productType} = req.params



let productbyType = await productModel
      .find({ productType, productStatus: true })  // show only active products
      .populate("parentcategoryName subcategoryName subsubcategoryName productMaterial productColor")
      .sort({ productOrder: 1 });

let resObj = {
 Status:1,
  staticPath:process.env.PRODUCTIMAGEPATH,
 productbyType

}

res.send(resObj)

}











let getsubCategory = async(req,res)=>{



let subcategoryData = await subcategoryModel.find({Status:true})

let resObj = {
 Status:1,
 subcategoryData
}

res.send(resObj)

}

let getColour = async(req,res)=>{



let colourData = await colourModel.find({colorStatus:true})

let resObj = {
 Status:1,
 colourData
}

res.send(resObj)

}

let getMaterial = async(req,res)=>{



let materialData = await materialModel.find({materialStatus:true})
let resObj = {
 Status:1,
 materialData
}

res.send(resObj)

}










module.exports={productDetails , getCategory, getsubCategory, getColour, getMaterial , getProductType , getProductbyType}