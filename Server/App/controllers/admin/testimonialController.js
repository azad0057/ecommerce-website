const {testimonialModel} = require("../../models/testimonialModel")

let testimonialAdd = async (req, res) => {
let insertObj = {...req.body}

if(req.file){
  if(req.file.filename){
    insertObj['categoryImage'] = req.file.filename
  }

}

try{

 let testimonialCollection = await testimonialModel(insertObj)
    let testimonialRes = await testimonialCollection.save()
      obj = {
            status: 1,
            msg: "testimonial Added",
         
            testimonialRes
        }

        res.send(obj)

} 
  catch (err) {
        
        let errMessage;
       

          if (err.code === 11000) {
            
    if (err.keyPattern.Name) {
        
        errMessage = "Name Already Exists";
    }
    if (err.keyPattern.Description) {
        errMessage = "Description Already Exists";
    }
}

        // ✅ Handle validation errors
        if (err.errors) {
            if (err.errors.question) {
                errMessage = err.errors.Name.message;
            }
            if (err.errors.answer) {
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


let testimonialView = async (req, res) => {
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
                {Name: { $regex: req.query.titleSearch, $options: "i" }},
                {Description: { $regex: req.query.titleSearch, $options: "i" }},
                {Designation: { $regex: req.query.titleSearch, $options: "i" }},
                {Designation: { $regex: req.query.titleSearch, $options: "i" }},
               



            ]
       

        }
        
       
     }








        

        let testimonialData = await testimonialModel.find(searchObj).skip(skip).limit(limit)
           let testimonialDatalength = await testimonialModel.find(searchObj)

      obj = {
            status: 1,
            msg: "testimonial Fetched",
            testimonialData,
             staticPath:process.env.TESTIMONIALIMAGEPATH,
            length:testimonialDatalength.length,
            totalPage:Math.ceil(testimonialDatalength.length/limit)
        }
        
        res.send(obj)

 
}

let testimonialDelete = async (req, res) => {
    let {id} = req.params;
    let obj
    testimonialModel.deleteOne({_id:id})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "testimonial Deleted",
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

let testimonialUpdate = async (req, res) => {
   let { id } = req.params;
   
    let updObj = { ...req.body }
    if (req.file) {
        if (req.file.filename) {
            updObj['categoryImage'] = req.file.filename
        }
         
    }
try{

 let testimonialRes = await testimonialModel.updateOne(
    {
        _id:id
    },
    {
        $set: updObj
    }
)

      obj = {
            status: 1,
            msg: "testimonial Updated",
            testimonialRes
        }

        res.send(obj)

}
   catch(err){
    let errMessage 
    if(err.code==11000){
        errMessage = "testimonial Name Already Exists"
    }

    

if(err.errors){
    if(err.errors.testimonialName){
        errMessage = err.errors.testimonialName.message
    }
     obj = {
            status: 0,
            errMessage
           
        }

  res.send(obj)
   }
}

 
}


let multitestimonialDelete =  (req, res) => {
    let {ids} = req.body;
    let obj
testimonialModel.deleteMany({_id: ids})
    .then((delres)=>{
        obj = {
            status: 1,
            msg: "All testimonial Deleted",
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

      let testimonialData = await testimonialModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "testimonial Fetched",
            testimonialData,
             staticPath:process.env.TESTIMONIALIMAGEPATH,
        }
        
        res.send(obj)





}

let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  testimonialModel.updateMany(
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











module.exports = {testimonialAdd , testimonialView , testimonialDelete , testimonialUpdate , multitestimonialDelete, editData, statusUpdate };
