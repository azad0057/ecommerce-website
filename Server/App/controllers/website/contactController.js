const { contactModel } = require("../../models/contactModel");


let contactAdd = async (req, res) => {
  try {
    // Create and save contact document
    const contact = new contactModel(req.body);
    const savedContact = await contact.save();

    res.send({
      status: 1,
      msg: "Thank you for contacting us!",
      contactData: savedContact,
    });
  } catch (err) {
    let errMessage = "Something went wrong";

    if (err.code === 11000) {
      errMessage = "This email or phone number already exists";
    } else if (err.errors) {
     
      if (err.errors.Email) errMessage = err.errors.Email.message;
      if (err.errors.Phone) errMessage = err.errors.Phone.message;
    }

    res.send({
      status: 0,
      errMessage,
    });
  }
};


let contactView = async (req, res) => {
      let skip = 0
      let limit = 5
        if(req.query.limit){

        limit = req.query.limit;
     }
     
     if(req.query.page){

        skip = (req.query.page - 1)*limit
     }
        

        let ContactData = await contactModel.find().skip(skip).limit(limit)
           let ContactDatalength = await contactModel.find()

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
let singleContactView = async (req, res) => {
  try {
    let id = req.params.id;
    let contact = await contactModel.findById(id);

    if (contact) {
      res.send({
        status: 1,
        msg: "Single contact fetched successfully",
        ContactData: contact,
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



let contactDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    contactModel.deleteOne({_id:id})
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

let contactUpdate = async (req, res) => {
let {id} = req.params;
      let obj = {}
try{

 let ContactRes = await contactModel.updateOne(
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

    

if(err.errors){
    if(err.errors.ContactName){
        errMessage = err.errors.ContactName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multicontactDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
contactModel.deleteMany({_id: ids})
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


let editData =async (req,res)=>{
    let {id} =req.params;
    let obj = {}

      let ContactData = await contactModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "Contact Fetched",
            ContactData
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  contactModel.updateMany(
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











module.exports = {contactAdd , contactView , singleContactView, contactDelete , contactUpdate , multicontactDelete, editData, statusUpdate };
