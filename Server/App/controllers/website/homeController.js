const { categoryModel } = require("../../models/categoryModel")
const { productModel } = require("../../models/productModel")




let getCategory = async(req,res)=>{



let categoryData = await categoryModel.find({Status:true})

let resObj = {
 Status:1,
 categoryData

}

res.send(resObj)

}







let getProduct = async(req,res)=>{

let {pid} = req.params;

let productData = await productModel.find({ parentcategoryName:pid, productStatus:true})

let resObj = {
 Status:1,
 productData,
 staticPath:process.env.PRODUCTIMAGEPATH,

}

res.send(resObj)

}




let allProduct = async(req,res)=>{

let {id} = req.params;

 let productData = await productModel
      .findById(id)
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







let getbestSelling= async(req,res)=>{



let  bestSelling = await productModel.find({ bestSelling:true, productStatus:true})

let resObj = {
 Status:1,
  staticPath:process.env.PRODUCTIMAGEPATH,
  bestSelling

}

res.send(resObj)

}



let gettopRated= async(req,res)=>{



let  ratedTop = await productModel.find({topRated:true, productStatus:true})

let resObj = {
 Status:1,
  staticPath:process.env.PRODUCTIMAGEPATH,
  ratedTop

}

res.send(resObj)

}










module.exports ={  getProduct, getCategory, allProduct,  getbestSelling, gettopRated }