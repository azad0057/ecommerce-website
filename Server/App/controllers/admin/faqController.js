let {faqsModel} = require('../../models/faqModel')
const addFaq = async (req, res) => {
    let obj = {};
    try {
        // ✅ Use "new"
        let faqCollection = new faqsModel(req.body);
        let faqRes = await faqCollection.save();

        obj = {
            status: 1,
            msg: "FAQ Added",
            faqRes
        };
        res.send(obj);
    } catch (err) {
        
        let errMessage;
       

          if (err.code === 11000) {
            
    if (err.keyPattern.question) {
        
        errMessage = "Question Already Exists";
    }
    if (err.keyPattern.answer) {
        errMessage = "Answer Already Exists";
    }
}

        // ✅ Handle validation errors
        if (err.errors) {
            if (err.errors.question) {
                errMessage = err.errors.question.message;
            }
            if (err.errors.answer) {
                errMessage = err.errors.answer.message;
            }
        }

        obj = {
            status: 0,
            errMessage
        };
        res.send(obj);
    }
};

let viewFaq = async(req,res)=>{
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
                {question: { $regex: req.query.titleSearch, $options: "i" }},
                {answer: { $regex: req.query.titleSearch, $options: "i" }}
            ]
       

        }
        
       
     }












    let faqData = await faqsModel.find(searchObj).skip(skip).limit(limit)
    let faqDatalength = await faqsModel.find(searchObj)
    obj = {
        status:1,
        msg:"FAQ Fetched",
        faqData,
        length:faqDatalength.length,
            totalPage:Math.ceil(faqDatalength.length/limit)
    }
    res.send(obj)
}

let deleteFaq = async(req,res)=>{
    let obj = {};
    let {id} = req.params;

    let faqData = await faqsModel.deleteOne({_id:id})
    .then((delRes)=>{

        obj = {
            status:1,
            msg:"FAQ Deleted",
            delRes
        }
        res.send(obj)

    })
    .catch((err)=>{
        obj = {
            status:0,
            msg:"FAQ Not Deleted",
            err
        }
        res.send(obj)
    })
}

let updateFaq = async(req,res)=>{
    let obj = {};
    let {id} = req.params;
    try{
        let faqRes= await faqsModel.updateOne({_id:id}, {$set:req.body})

        obj = {
            status:1,
            msg:"FAQ Updated",
            faqRes
        }
        res.send(obj)
    }
   catch (err) {
        
        let errMessage;
        // let errMessage = "Something went wrong"; // default fallback

        // ✅ Handle duplicate key error
          if (err.code === 11000) {
            
    if (err.keyPattern.question) {
        
        errMessage = "Question Already Exists";
    }
    if (err.keyPattern.answer) {
        errMessage = "Answer Already Exists";
    }
}

        // ✅ Handle validation errors
        if (err.errors) {
            if (err.errors.question) {
                errMessage = err.errors.question.message;
            }
            if (err.errors.answer) {
                errMessage = err.errors.answer.message;
            }
        }

        obj = {
            status: 0,
            errMessage
        };
        res.send(obj);
    }
}

let multiDeleteFaq = async(req,res)=>{
    let obj = {};
    let {ids} = req.body;
    try{
        let delRes = await faqsModel.deleteMany({_id: ids})
        obj = {
            status:1,
            msg:"FAQs Deleted",
            delRes
        }
        res.send(obj)
    }
    catch(err){
        obj = {
            status:0,
            msg:"FAQs Not Deleted",
            err
        }
        res.send(obj)
    }
}



let editData =async (req,res)=>{
    let {id} =req.params;
    let obj = {}

      let faqData = await faqsModel.findOne({_id:id})

      obj = {
            status: 1,
            msg: "faq Fetched",
            faqData
        }
        
        res.send(obj)




    }


    let statusUpdate = async(req, res) => {
    let  { ids } = req.body;
    
 let updateRes= await  faqsModel.updateMany(
        { _id:ids },
        [
            {
                $set:{
                   statusName:{
                    $not:"$statusName"
                   } 
                }
            }
        ]
   )
    let obj = {
        status: 1,
        msg:"Status updated",
     updateRes
    }

    res.send(obj)

}

module.exports = {addFaq, viewFaq, deleteFaq, updateFaq, multiDeleteFaq, editData, statusUpdate  };