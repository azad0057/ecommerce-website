const {whychooseModel} = require("../../models/whychooseModel")

let whychooseAdd = async (req, res) => {
let insertObj = {...req.body}

if(req.file){
  if(req.file.filename){
    insertObj['categoryImage'] = req.file.filename
  }

}

try{

 let whychooseCollection = await whychooseModel(insertObj)
    let whychooseRes = await whychooseCollection.save()
      obj = {
            status: 1,
            msg: "whychoose Added",
         
            whychooseRes
        }

        res.send(obj)

} 
   catch (err) {
        
        let errMessage;
       

          if (err.code === 11000) {
            
    if (err.keyPattern.titleName) {
        
        errMessage = "Title Name Already Exists";
    }
    if (err.keyPattern.Description) {
        errMessage = "Description Already Exists";
    }
}

        // ✅ Handle validation errors
        if (err.errors) {
            if (err.errors.titleName) {
                errMessage = err.errors.question.message;
            }
            if (err.errors.Description) {
                errMessage = err.errors.Description.message;
            }
        }

        obj = {
            status: 0,
            errMessage
        };
        res.send(obj);
    }



   
}


let whychooseView = async (req, res) => {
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
                {titleName: { $regex: req.query.titleSearch, $options: "i" }},
                {Description: { $regex: req.query.titleSearch, $options: "i" }}
            ]
       

        }
        
       
     }

        

        let whychooseData = await whychooseModel.find(searchObj).skip(skip).limit(limit)
           let whychooseDatalength = await whychooseModel.find(searchObj)

      obj = {
            status: 1,
            msg: "whychoose Fetched",
            whychooseData,
             staticPath:process.env.WHYCHOOSEIMAGEPATH,
            length:whychooseDatalength.length,
            totalPage:Math.ceil(whychooseDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let whychooseDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    whychooseModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "whychoose Deleted",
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

let whychooseUpdate = async (req, res) => {
   let { id } = req.params;
   
    let updObj = { ...req.body }
    if (req.file) {
        if (req.file.filename) {
            updObj['categoryImage'] = req.file.filename
        }
         
    }
try{

 let whychooseRes = await whychooseModel.updateOne(
    {
        _id:id
    },
    {
        $set: updObj
    }
)

      obj = {
            status: 1,
            msg: "whychoose Updated",
            whychooseRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "whychoose Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.whychooseName){
        errMessage = err.errors.whychooseName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multiwhychooseDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
whychooseModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All whychoose Deleted",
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

      let whychooseData = await whychooseModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "whychoose Fetched",
            whychooseData,
           staticPath:process.env.WHYCHOOSEIMAGEPATH,
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  whychooseModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   Status:{
                    $not:"$Status"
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











module.exports = {whychooseAdd , whychooseView , whychooseDelete , whychooseUpdate , multiwhychooseDelete, editData, statusUpdate };
