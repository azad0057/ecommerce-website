const { adminauthModel } = require("../../models/adminauthModel")

let adminLogin = async(req,res)=>{
    let { adminEmail, adminPassword} = req.body

    let admin = await adminauthModel.findOne({ adminEmail, adminPassword})
       let resObj

    if(admin){
      let resObj ={
          status:1,
          admin

      }

        res.send(resObj)
    }

 else{


let resObj ={
          status:0,
          msg: 'Email or Password incorrect'

      }

        res.send(resObj)







 }

}






let adminChangePassword = async (req, res) => {
    let { id } = req.params
    let { oldPassword, newPassword, confirmPass } = req.body;

    //Check Old Password

    let checkPassword = await adminauthModel.findOne({ _id: id, adminPassword: oldPassword })
    let resObj;
    if (checkPassword) {
        //New Password === Confirm 

        if (newPassword == confirmPass) {
            //Password Update
            await adminauthModel.updateOne(
                {_id:id},
                {
                  $set:{
                    adminPassword:newPassword
                  }
                }
            )   
            
            resObj = {
                status: 1,
                msg: "Password Changed"
            }
             res.send(resObj);
        }
        else {
            resObj = {
                status: 0,
                msg: "New Password or Confirm Password not matched"
            }
             res.send(resObj);
        }
    }
    else {
        resObj = {
            status: 0,
            msg: "Invalid Old Password"
        }
         res.send(resObj);
    }


}

module.exports = { adminLogin, adminChangePassword }