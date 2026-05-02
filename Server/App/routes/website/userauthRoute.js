let express = require('express');
const { sendOtp, createUser, loginUser, googleLoginUser, changePassword } = require('../../controllers/website/userauthController');
const {checkToken} = require('../../middleware/checkToken');


let userauthRoutes = express.Router();

userauthRoutes.post("/sendotp", sendOtp )
userauthRoutes.post("/createuser", createUser )
userauthRoutes.post("/loginuser", loginUser )
userauthRoutes.post("/googleloginuser", googleLoginUser)
userauthRoutes.post("/changepassword",checkToken, changePassword )

module.exports={userauthRoutes}