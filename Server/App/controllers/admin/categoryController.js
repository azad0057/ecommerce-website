const {categoryModel} = require("../../models/categoryModel")

let categoryAdd = async (req, res) => {
let insertObj = {...req.body}

if(req.file){
  if(req.file.filename){
    insertObj['categoryImage'] = req.file.filename
  }

}

try{

 let categoryCollection = await categoryModel(insertObj)
    let categoryRes = await categoryCollection.save()
      obj = {
            status: 1,
            msg: "category Added",
         
            categoryRes
        }

        res.send(obj)

} 
   catch(err){
    let errMessage
    if(err.code==11000){
        errMessage = "category Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.categoryName){
        errMessage = err.errors.categoryName.message
    }
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   
}



   
}


let categoryView = async (req, res) => {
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
                {categoryName: { $regex: req.query.titleSearch, $options: "i" }},
               
            ]
       

        }
        
       
     }
        

        let categoryData = await categoryModel.find(searchObj).skip(skip).limit(limit)
           let categoryDatalength = await categoryModel.find(searchObj)

      obj = {
            status: 1,
            msg: "category Fetched",
            categoryData,
            staticPath:process.env.CATEGORYIMAGEPATH,
            length:categoryDatalength.length,
            totalPage:Math.ceil(categoryDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let categoryDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    categoryModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "category Deleted",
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

let categoryUpdate = async (req,res) => {
    let { id } = req.params;
   
    let updObj = { ...req.body }
    if (req.file) {
        if (req.file.filename) {
            updObj['categoryImage'] = req.file.filename
        }
         
    }
 

try{

 let categoryRes = await categoryModel.updateOne(
    {
        _id:id
    },
    {
        $set:updObj
    }
)

      obj = {
            status: 1,
            msg: "category Updated",
            categoryRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "category Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.categoryName){
        errMessage = err.errors.categoryName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multicategoryDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
categoryModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All category Deleted",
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

      let categoryData = await categoryModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "category Fetched",
            categoryData,
             staticPath: process.env.CATEGORYIMAGEPATH
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  categoryModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   categoryStatus:{
                    $not:"$categoryStatus"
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











module.exports = {categoryAdd , categoryView , categoryDelete , categoryUpdate , multicategoryDelete, editData, statusUpdate };
