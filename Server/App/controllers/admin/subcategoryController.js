const { categoryModel } = require("../../models/categoryModel")
const {subcategoryModel} = require("../../models/subcategoryModel")

let subcategoryAdd = async (req, res) => {
let insertObj = {...req.body}

if(req.file){
  if(req.file.filename){
    insertObj['subcategoryImage'] = req.file.filename
  }

}

try{

 let subcategoryCollection = await subcategoryModel(insertObj)
    let subcategoryRes = await subcategoryCollection.save()
      obj = {
            status: 1,
            msg: "subcategory Added",
         
            subcategoryRes
        }

        res.send(obj)

} 
   catch(err){
    let errMessage
    if(err.code==11000){
        errMessage = "subcategory Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.subcategoryName){
        errMessage = err.errors.subcategoryName.message
    }
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   
}



   
}


let subcategoryView = async (req, res) => {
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
                {subcategoryName: { $regex: req.query.titleSearch, $options: "i" }},
                {parentcategoryName: { $regex: req.query.titleSearch, $options: "i" }}
            ]
       

        }
        
       
     }










        

        let subcategoryData = await subcategoryModel.find(searchObj) .populate("parentcategoryName", "categoryName").skip(skip).limit(limit)
           let subcategoryDatalength = await subcategoryModel.find(searchObj)

      obj = {
            status: 1,
            msg: "subcategory Fetched",
            subcategoryData,
            staticPath:process.env.SUBCATEGORYIMAGEPATH,
            length:subcategoryDatalength.length,
            totalPage:Math.ceil(subcategoryDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let subcategoryDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    subcategoryModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "subcategory Deleted",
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

let subcategoryUpdate = async (req, res) => {


   let { id } = req.params;
   
    let updObj = { ...req.body }
    if (req.file) {
        if (req.file.filename) {
            updObj['categoryImage'] = req.file.filename
        }
         
    }

     
try{

 let subcategoryRes = await subcategoryModel.updateOne(
    {
        _id:id
    },
    {
        $set: updObj
    }
)

      obj = {
            status: 1,
            msg: "subcategory Updated",
            subcategoryRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "subcategory Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.subcategoryName){
        errMessage = err.errors.subcategoryName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multisubcategoryDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
subcategoryModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All subcategory Deleted",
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

      let subcategoryData = await subcategoryModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "subcategory Fetched",
            subcategoryData,
            staticPath:process.env.SUBCATEGORYIMAGEPATH,
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  subcategoryModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   subcategoryStatus:{
                    $not:"$subcategoryStatus"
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







module.exports = {parentCategory, subcategoryAdd , subcategoryView , subcategoryDelete , subcategoryUpdate , multisubcategoryDelete, editData, statusUpdate };
