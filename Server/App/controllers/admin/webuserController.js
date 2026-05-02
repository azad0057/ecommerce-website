const { userModel } = require("../../models/userModel");

let viewWebuser= async (req, res) => {
      let skip = 0
      let limit = 5
        if(req.query.limit){

        limit = req.query.limit;
     }
     
     if(req.query.page){

        skip = (req.query.page - 1)*limit
     }
        

        let ContactData = await userModel.find().skip(skip).limit(limit)
           let ContactDatalength = await userModel.find()

      obj = {
            status: 1,
            msg: "Contact Fetched",
            ContactData,
            length:ContactDatalength.length,
            totalPage:Math.ceil(ContactDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let usercontactDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    userModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "Contact Deleted",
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



let userstatusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  userModel.updateMany(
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


let multiuserDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
userModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All Users Deleted",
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











module.exports={viewWebuser,usercontactDelete,userstatusUpdate,multiuserDelete}