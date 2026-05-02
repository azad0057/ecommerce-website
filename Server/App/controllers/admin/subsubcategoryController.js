const { categoryModel } = require("../../models/categoryModel")
const { subcategoryModel } = require("../../models/subcategoryModel")
const {subsubcategoryModel} = require("../../models/subsubcategoryModel")

let subsubcategoryAdd = async (req, res) => {
let insertObj = {...req.body}

if(req.file){
  if(req.file.filename){
    insertObj['subsubcategoryImage'] = req.file.filename
  }

}

try{

 let subsubcategoryCollection = await subsubcategoryModel(insertObj)
    let subsubcategoryRes = await subsubcategoryCollection.save()
      obj = {
            status: 1,
            msg: "subsubcategory Added",
         
            subsubcategoryRes
        }

        res.send(obj)

} 
   catch(err){
    let errMessage
    if(err.code==11000){
        errMessage = "subsubcategory Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.subsubcategoryName){
        errMessage = err.errors.subsubcategoryName.message
    }
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   
}



   
}


let subsubcategoryView = async (req, res) => {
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
                {subsubcategoryName: { $regex: req.query.titleSearch, $options: "i" }},
               
              
            ]
       

        }
        
       
     }











        let subsubcategoryData = await subsubcategoryModel.find(searchObj).populate("parentcategoryName", "categoryName").populate('subcategoryName', 'subcategoryName').skip(skip).limit(limit)
           let subsubcategoryDatalength = await subsubcategoryModel.find(searchObj)

      obj = {
            status: 1,
            msg: "subsubcategory Fetched",
            subsubcategoryData,
            staticPath:process.env.SUBSUBCATEGORYIMAGEPATH,
            length:subsubcategoryDatalength.length,
            totalPage:Math.ceil(subsubcategoryDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let subsubcategoryDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    subsubcategoryModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "subsubcategory Deleted",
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

let subsubcategoryUpdate = async (req, res) => {
   let { id } = req.params;
   
    let updObj = { ...req.body }
    if (req.file) {
        if (req.file.filename) {
            updObj['categoryImage'] = req.file.filename
        }
         
    }
try{

 let subsubcategoryRes = await subsubcategoryModel.updateOne(
    {
        _id:id
    },
    {
        $set: updObj
    }
)

      obj = {
            status: 1,
            msg: "subsubcategory Updated",
            subsubcategoryRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "subsubcategory Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.subsubcategoryName){
        errMessage = err.errors.subsubcategoryName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multisubsubcategoryDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
subsubcategoryModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All subsubcategory Deleted",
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

      let subsubcategoryData = await subsubcategoryModel.findOne({_id:id}) .populate("parentcategoryName", "categoryName")
      .populate("subcategoryName", "subcategoryName");

      obj = {
            status: 1,
            msg: "subsubcategory Fetched",
            subsubcategoryData,
             staticPath:process.env.SUBSUBCATEGORYIMAGEPATH,
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  subsubcategoryModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   subsubcategoryStatus:{
                    $not:"$subsubcategoryStatus"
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
    let {parentid} =req.params
    let subcategoryData = await subcategoryModel.
    find({ subcategoryStatus: true, parentcategoryName:parentid }).select('subcategoryName')
    
    
    let obj = {
        status: 1,
        subcategoryData

    }

    res.send(obj)
}




module.exports = {subdataCategory, parentCategory, subsubcategoryAdd , subsubcategoryView , subsubcategoryDelete , subsubcategoryUpdate , multisubsubcategoryDelete, editData, statusUpdate };
