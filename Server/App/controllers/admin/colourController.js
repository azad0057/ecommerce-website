const { colourModel } = require("../../models/colourModels")

let colourAdd = async (req, res) => {
let obj = {}
try{

 let colorCollection = await colourModel(req.body)
    let colorRes = await colorCollection.save()
      obj = {
            status: 1,
            msg: "Color Added",
            colorRes
        }

        res.send(obj)

} 
   catch(err){
    let errMessage
    if(err.code==11000){
        errMessage = "Color Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.colorName){
        errMessage = err.errors.colorName.message
    }
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   
}
}

let colourView = async (req, res) => {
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
                {colorName: { $regex: req.query.titleSearch, $options: "i" }},
                {colorCode: { $regex: req.query.titleSearch, $options: "i" }}
            ]
       

        }
       
     }

        let colorData = await colourModel.find(searchObj).skip(skip).limit(limit)
           let colorDatalength = await colourModel.find(searchObj)

      obj = {
            status: 1,
            msg: "Color Fetched",
            colorData,
            length:colorDatalength.length,
            totalPage:Math.ceil(colorDatalength.length/limit)
        }
        
        res.send(obj)

 
}


let colourDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    colourModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "Color Deleted",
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

let colourUpdate = async (req, res) => {
let {id} = req.params;
      let obj = {}
try{

 let colorRes = await colourModel.updateOne(
    {
        _id:id
    },
    {
        $set: req.body
    }
)

      obj = {
            status: 1,
            msg: "Color Updated",
            colorRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "Color Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.colorName){
        errMessage = err.errors.colorName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multicolourDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
colourModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All Colors Deleted",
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

      let colorData = await colourModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "Color Fetched",
            colorData
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  colourModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   colorStatus:{
                    $not:"$colorStatus"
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











module.exports = {colourAdd , colourView , colourDelete , colourUpdate , multicolourDelete, editData, statusUpdate };
