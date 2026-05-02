
const { transporter } = require("../../config/mailConfig");
const bcrypt = require('bcrypt');
const { userModel } = require("../../models/userModel");
let jwt = require('jsonwebtoken');
const saltRounds = 10;



let userOtp = new Map()

let sendOtp = async(req,res)=>{
    let{email}= req.body

    let OTP = Number((Math.random()*999999999).toString().split(".")[0].slice(0,4))
   

userOtp.set(email, OTP);


  const info = await transporter.sendMail({
    from: '"MONSTA OTP" <azadbhati825@gmail.com>',
    to: email,
    subject: "OTP|MONSATA ✔",
    text: "OTP", // plain‑text body
    html: `<b> OTP ${OTP} </b>`, // HTML body
  });

    

let Obj = {
    
    status:1,
    msg:"OTP sent"


}


    res.send(Obj)

}



let createUser = async(req,res)=>{
  let  {name, email, phone, password, otp } = req.body
 
let resObj
let myOTP = userOtp.get(email);

if(otp==myOTP){

    const hash = bcrypt.hashSync(password, saltRounds);
    let userObj ={
        name,
        email,
        phone,
        password:hash
    }

   let user = await userModel(userObj)
   let userRes = await user.save()

resObj={
    status:1,
    userRes,
    msg: "User Account Created"
}
res.send(resObj)



}

else{

resObj={
    status:0,
    msg: "Invalid OTP"
}
res.send(resObj)


}


}


let loginUser = async(req,res)=>{
    let {email, password} = req.body
    checkEmail = await userModel.findOne({email})
    let resObj;


    if(checkEmail){

        dbuserPassword = checkEmail.password
       let checkPassword = bcrypt.compareSync(password, dbuserPassword);



let token = jwt.sign({ id:checkEmail._id  }, process.env.TOKENKEY);









       if(checkPassword){
resObj={
    status:1,
    user :checkEmail,
    token

}

     res.send(resObj);

       }else{

resObj={
    status:0,
    msg: "Invalid Password"

}
res.send(resObj);

       }


    }
    
    else{

       resObj={
    status:0,
    msg: "Invalid Email"
} 

    res.send(resObj);


    }


}

const googleLoginUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!email) {
      return res.status(400).send({
        status: 0,
        msg: "Email is required",
      });
    }

 
    let user = await userModel.findOne({ email });

  
    if (!user) {
      user = await userModel.create({ name, email });
    }

   
    res.send({
      status: 1,
      user,
      msg: "Login successful",
    });

  } catch (error) {
    console.error("Error in googleLoginUser:", error);
    res.status(500).send({
      status: 0,
      msg: "Server error. Please try again later.",
      error: error.message,
    });
  }
};



let changePassword = async(req,res)=>{
  

let {id,currentPassword, newPassword, confirmPassword} = req.body;



let checkUser = await userModel.findOne({ _id:id })


// if (!checkUser) {
//       return res.send({
//         status: 0,
//         msg: "User not found. Please log in again.",
//       });
//     }






let dbPass = checkUser.password

let checkcurrentPassword = bcrypt.compareSync(currentPassword, dbPass);
let Obj
if(checkcurrentPassword){

  if(newPassword==confirmPassword){
 const hash = bcrypt.hashSync(newPassword, saltRounds);

 let passUpdate = await userModel.updateOne(
  {
                    _id:id
                },
                {
                    $set: {
                        password: hash
                    }
                }


 )

 Obj ={

 status:1,
 passUpdate,
    msg: "Password Change SuccessFully"

  }





  }
  else{

 Obj ={

 status:0,
    msg: "NewPassword Not Match With Confirm Password"

  }


  }



}
else{

  Obj ={

 status:0,
    msg: "Please Enter Correct Password"

  }
 



}





res.send(Obj)



}



module.exports={sendOtp, createUser, loginUser, googleLoginUser,changePassword }