const { categoryModel } = require("../../models/categoryModel")
const { subcategoryModel } = require("../../models/subcategoryModel")
const {productModel} = require("../../models/productModel")
const { subsubcategoryModel } = require("../../models/subsubcategoryModel")
const { materialModel } = require("../../models/materialModel")
const { colourModel } = require("../../models/colourModels")
const { mySlug } = require("../../config/slug")


let productAdd = async (req, res) => {
let insertObj = {...req.body}

 if (req.files) {
        if (req.files.productImage) {
            insertObj['productImage'] =req.files.productImage[0].filename
        }
  

    
        if (req.files.backImage) {
            insertObj['backImage'] =req.files.backImage[0].filename
        }
  

  
        if (req.files.productGallery) {
            
            insertObj['productGallery'] =req.files.productGallery.map((v)=>v.filename)
        }
    }
 
    
    insertObj['slug'] = mySlug(req.body.productName )

let obj

try{

 let productCollection = await productModel(insertObj)
    let productRes = await productCollection.save()
      obj = {
            status: 1,
            msg: "product Added",
         
            productRes
        }

        res.send(obj)

} 
   catch(err){
    let errMessage
    if(err.code==11000){
        errMessage = "product Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.productName){
        errMessage = err.errors.productName.message
    }
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   
}



   
}


let productView = async (req, res) => {
      let skip = 0
      let limit = 5
        if(req.query.limit){

        limit = req.query.limit;
     }
     
     if(req.query.page){

        skip = (req.query.page - 1)*limit
     }


 searchObj = {}
     if(req.query.titleSearch){
        searchObj = {
            $or:[
                {productName: { $regex: req.query.titleSearch, $options: "i" }},
              
            ]
       

        }
        
       
     }







        

        let productData = await productModel.find(searchObj).populate("parentcategoryName", "categoryName").populate('subcategoryName', 'subcategoryName').populate('subsubcategoryName', 'subsubcategoryName').skip(skip).limit(limit)
           let productDatalength = await productModel.find(searchObj)

      obj = {
            status: 1,
            msg: "product Fetched",
            productData,
            staticPath:process.env.PRODUCTIMAGEPATH,
            length:productDatalength.length,
            totalPage:Math.ceil(productDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let productDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    productModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "product Deleted",
            delres
        }
        res.send(obj)
    })
    .catch((err)=>{
        obj ={
            status: 0,
            err
        }
        res.send(obj)
    })
}

let productUpdate = async (req, res) => {
   let { id } = req.params;
   
    let updObj = { ...req.body }
 if (req.files) {
        if (req.files.productImage) {
            updObj['productImage'] =req.files.productImage[0].filename
        }
  

    
        if (req.files.backImage) {
            updObj['backImage'] =req.files.backImage[0].filename
        }
  

  
        if (req.files.productGallery) {
            
            updObj['productGallery'] =req.files.productGallery.map((v)=>v.filename)
        }
    }
 
    
    updObj['slug'] = mySlug(req.body.productName )
try{

 let productRes = await productModel.updateOne(
    {
        _id:id
    },
    {
        $set: updObj
    }
)

      obj = {
            status: 1,
            msg: "product Updated",
            productRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "product Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.productName){
        errMessage = err.errors.productName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multiproductDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
productModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All product Deleted",
            delres
        }
        res.send(obj)
    })
    .catch((err)=>{
        obj ={
            status: 0,
            err
        }
        res.send(obj)
    })

}


let editData =async (req,res)=>{
    let {id} =req.params;
    let obj = {}

      let productData = await productModel.findOne({_id:id}) .populate("parentcategoryName", "categoryName")
      .populate("subcategoryName", "subcategoryName").populate("subsubcategoryName", "subsubcategoryName")

      obj = {
            status: 1,
            msg: "product Fetched",
            productData,
             staticPath:process.env.productIMAGEPATH,
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  productModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   productStatus:{
                    $not:"$productStatus"
                   } 
                }
            }
        ]
   )
    let obj = {
        status: 1,
        msg:"Status updated",
        
    }

    res.send(obj)

}



let parentCategory = async (req,res) => {
    let categoryData = await categoryModel.
    find({ Status: true }).select('categoryName')
    
    
    let obj = {
        status: 1,
        categoryData

    }

    res.send(obj)
}


let subdataCategory = async (req,res) => {
    let {parentid} =req.params;
    let subcategoryData = await subcategoryModel.
    find({ subcategoryStatus: true, parentcategoryName:parentid }).select('subcategoryName')
    
    
    let obj = {
        status: 1,
        subcategoryData

    }

    res.send(obj)
}

let subsubdataCategory = async (req,res) => {
    let {subid} =req.params
    let subsubcategoryData = await subsubcategoryModel.
    find({ subsubcategoryStatus: true, subcategoryName:subid }).select('subsubcategoryName')
    
    
    let obj = {
        status: 1,
        subsubcategoryData

    }

    res.send(obj)
}

let getColors = async (req, res) => {
    let colorData = await colourModel.
        find({ colorStatus: true })
        .select('colorName')
    let obj = {
        status: 1,
        colorData

    }

    res.send(obj)
}


let getMaterial = async (req, res) => {
    let materialData = await materialModel.
        find({ materialStatus: true })
        .select('materialName')
    let obj = {
        status: 1,
        materialData

    }

    res.send(obj)
}


module.exports = {getMaterial, getColors ,subsubdataCategory, subdataCategory, parentCategory, productAdd , productView , productDelete , productUpdate , multiproductDelete, editData, statusUpdate };
 