const { newsletterModel } = require("../../models/newsletterModel");


let newletterView = async (req, res) => {
      let skip = 0
      let limit = 5
        if(req.query.limit){

        limit = req.query.limit;
     }
     
     if(req.query.page){

        skip = (req.query.page - 1)*limit
     }
        

        let ContactData = await newsletterModel.find().skip(skip).limit(limit)
           let ContactDatalength = await newsletterModel.find()

      obj = {
            status: 1,
            msg: "Contact Fetched",
            ContactData,
            length:ContactDatalength.length,
            totalPage:Math.ceil(ContactDatalength.length/limit)
        }
        
        res.send(obj)

 
}

// ✅ Get single contact by ID
let singlenewletterView = async (req, res) => {
  try {
    let id = req.params.id;
    let  ContactData = await newsletterModel.findById(id);

    if (ContactData) {
      res.send({
        status: 1,
        msg: "Single contact fetched successfully",
        ContactData
      });
    } else {
      res.send({
        status: 0,
        msg: "Contact not found",
      });
    }
  } catch (error) {
    console.log(error);
    res.send({
      status: 0,
      msg: "Something went wrong",
    });
  }
};



let newletterDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    newsletterModel.deleteOne({_id:id})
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

let newletterUpdate = async (req, res) => {
let {id} = req.params;
      let obj = {}
try{

 let ContactRes = await newsletterModel.updateOne(
    {
        _id:id
    },
    {
        $set: req.body
    }
)

      obj = {
            status: 1,
            msg: "Contact Updated",
            ContactRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "Contact Name Already Exists"
    }

    

    obj = {
        status: 0,
        errMessage,
        err
    }
}

 
}


let multinewletterDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
newsletterModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All Contacts Deleted",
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


let editnewletterData =async (req,res)=>{
    let {id} =req.params;
    let obj = {}

      let ContactData = await newsletterModel.findOne({_id:id})
      obj = {
            status: 1,
            msg: "Contact Fetched",
            ContactData
        }
        
        res.send(obj)





}

let statusnewletterUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  newsletterModel.updateMany(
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
module.exports={newletterView,singlenewletterView,newletterDelete,newletterUpdate,multinewletterDelete,editnewletterData,statusnewletterUpdate}








