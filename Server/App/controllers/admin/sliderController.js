const {sliderModel} = require("../../models/sliderModel")

let sliderAdd = async (req, res) => {
let insertObj = {...req.body}

if(req.file){
  if(req.file.filename){
    insertObj['categoryImage'] = req.file.filename
  }

}

try{

 let sliderCollection = await sliderModel(insertObj)
    let sliderRes = await sliderCollection.save()
      obj = {
            status: 1,
            msg: "slider Added",
         
            sliderRes
        }

        res.send(obj)

} 
   catch(err){
    let errMessage
    if(err.code==11000){
        errMessage = "slider Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.sliderName){
        errMessage = err.errors.sliderName.message
    }
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   
}



   
}


let sliderView = async (req, res) => {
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
               
            ]
       

        }
        
       
     }





        

        let sliderData = await sliderModel.find(searchObj).skip(skip).limit(limit)
           let sliderDatalength = await sliderModel.find(searchObj)

      obj = {
            status: 1,
            msg: "slider Fetched",
            sliderData,
            staticPath:process.env.SLIDERIMAGEPATH,
            length:sliderDatalength.length,
            totalPage:Math.ceil(sliderDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let sliderDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    sliderModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "slider Deleted",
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

let sliderUpdate = async (req, res) => {
   let { id } = req.params;
   
    let updObj = { ...req.body }
    if (req.file) {
        if (req.file.filename) {
            updObj['categoryImage'] = req.file.filename
        }
         
    }
try{

 let sliderRes = await sliderModel.updateOne(
    {
        _id:id
    },
    {
        $set:updObj
    }
)

      obj = {
            status: 1,
            msg: "slider Updated",
            sliderRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "slider Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.sliderName){
        errMessage = err.errors.sliderName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multisliderDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
sliderModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All slider Deleted",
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

      let sliderData = await sliderModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "slider Fetched",
            sliderData,
              staticPath:process.env.SLIDERIMAGEPATH,
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  sliderModel.updateMany(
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











module.exports = {sliderAdd , sliderView , sliderDelete , sliderUpdate , multisliderDelete, editData, statusUpdate };
