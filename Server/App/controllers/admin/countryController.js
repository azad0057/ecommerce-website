const { countryModel } = require("../../models/countryModel");

let addCountry = async(req,res)=>{
let obj = {};
try{
    let countryCollection = await countryModel(req.body)
    let countryRes = await countryCollection.save()
    obj = {
        status:1,
        msg:"Country Added",
        countryRes
    }
    res.send(obj)
}
catch(err){

    let errMessage
    if(err.code==11000){
        errMessage = "Country Name Already Exists"
    }
    if(err.errors){
        if(err.errors.countryName){
            errMessage = err.errors.countryName.message
        }
        }
    obj = {
        status:0,
        errMessage
    }
    res.send(obj)

}
}






let viewCountry = async(req,res)=>{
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
                {countryName: { $regex: req.query.titleSearch, $options: "i" }},
                
            ]
       

        }
    }


    let countryData =await countryModel.find(searchObj).skip(skip).limit(limit)
    let countryDatalength =await countryModel.find(searchObj)
    obj = {
        status:1,
        msg:"Country Fetched",
        countryData,
        length:countryDatalength.length,
            totalPage:Math.ceil(countryDatalength.length/limit)
    }
    res.send(obj)
}


let deleteCountry = async(req,res)=>{
    let obj = {};
    let {id} = req.params;
    
        let countryData = await countryModel.deleteOne({_id:id})
        .then((delRes)=>{
      
            obj = {
                status:1,
                msg:"Country Deleted",
                delRes
            }
            res.send(obj)

        })
        .catch((err)=>{
            obj = {
                status:0,
                msg:"Country Not Deleted",
                err
            }
             res.send(obj)
        })
   
}

let updateCountry = async(req,res)=>{
    let obj = {};
    let {id} = req.params;
    try{
    let countryRes= await countryModel.updateOne({_id:id}, {$set:req.body})
   
    obj = {
        status:1,
        msg:"Country Updated",
        countryRes
    }
    res.send(obj)
}
catch(err){

    let errMessage
    if(err.code==11000){
        errMessage = "Country Name Already Exists"
    }
    if(err.errors){
        if(err.errors.countryName){
            errMessage = err.errors.countryName.message
        }
        }
    obj = {
        status:0,
        errMessage
    }
    res.send(obj)

}
}


let multiDeleteCountry = async(req,res)=>{
    let obj = {};
    let {ids} = req.body;
    try{
        let delRes = await countryModel.deleteMany({_id: ids})
        obj = {
            status:1,
            msg:"Countries Deleted",
            delRes
        }
        res.send(obj)
    }
    catch(err){
        obj = {
            status:0,
            msg:"Countries Not Deleted",
            err
        }
        res.send(obj)
    }
}



let editData =async (req,res)=>{
    let {id} =req.params;
    let obj = {}

      let countryData = await countryModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "Country Fetched",
            countryData
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  countryModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   countryStatus:{
                    $not:"$countryStatus"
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

module.exports = {addCountry, viewCountry, deleteCountry, updateCountry, multiDeleteCountry,editData,statusUpdate };