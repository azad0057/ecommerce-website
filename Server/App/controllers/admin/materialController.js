let {materialModel} = require('../../models/materialModel');

let  materialAdd = async (req, res) =>{

let obj={}
try{


    let materialCollection = await materialModel(req.body)
            let materialRes = await materialCollection.save();
obj ={
    status: 1,
     msg: "Material Added",
        materialRes
}

res.send(obj);

}

catch(error){
    let errMessage
    if(error.code == 11000){
        errMessage = "Material Color Name Already Exists"
    }

    if(error.errors){
        if(error.errors.materialName){
            errMessage = error.errors.materialName.message
        }
    }
    obj = {
        status: 0,
        errMessage
       
    }
    res.send(obj);
}


}



let materialView = async(req,res)=>{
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
                {materialName: { $regex: req.query.titleSearch, $options: "i" }},
               
            ]
       

        }
        
       
     }















let materialData = await materialModel.find(searchObj).skip(skip).limit(limit)
let materialDatalength = await materialModel.find(searchObj)
obj = {
    status: 1,
     msg: "Material Fetched",
        materialData,
        length:materialDatalength.length,
            totalPage:Math.ceil(materialDatalength.length/limit)
    }
    res.send(obj);
}







let materialDelete = async(req,res)=>{

let {id} = req.params;
let obj
materialModel.deleteOne({_id:id})
.then((delRes)=>{
    obj = {
        status: 1,
        msg: "Material Color Deleted",
        delRes
    }
    res.send(obj);
})
.catch((error)=>{
    obj = {
        status: 0,
         error
    }
    res.send(obj);
})

}




let materialUpdate = async(req,res)=>{

let {id} = req.params;
let obj={};
try{
let materialRes = await materialModel.updateOne(
    {_id:id},
    {$set:req.body}
);
obj = {
    status: 1,
    msg: "Material Color Updated",
    materialRes
}
res.send(obj);
}
catch(error){
    let errMessage;
    if(error.errors == 11000){
        errMessage = "Material Color Name Already Exists"
    }
    if(error.errors){
        if(error.errors.colorName){
            errMessage = error.errors.colorName.message
        }
    }
obj = {
    status: 0,
    errMessage
}
res.send(obj);
}
}



let multimaterialDelete = async(req,res)=>{

let {id} = req.body;
let obj
materialModel.deleteMany({_id:id})
.then((delRes)=>{
    obj = {
        status: 1,
        msg: "All Material Color Deleted",
        delRes
    }
    res.send(obj);
})
.catch((error)=>{
    obj = {
        status: 0,
         error
    }
    res.send(obj);
})
}




let editData =async (req,res)=>{
    let {id} =req.params;
    let obj = {}

      let materialData = await materialModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "material Fetched",
            materialData
        }
        
        res.send(obj)




    }

   let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  materialModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   materialStatus:{
                    $not:"$materialStatus"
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



module.exports = {materialAdd, materialView, materialDelete, materialUpdate, multimaterialDelete, editData, statusUpdate };