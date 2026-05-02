let express = require('express');
const { adminLogin, adminChangePassword } = require('../../controllers/admin/authController');

let adminauthRoutes = express.Router();

let multer = require("multer")
const upload = multer()

adminauthRoutes.post('/login', upload.none(), adminLogin );  // http://localhost:8000/admin/adminauth/addadminauth//
adminauthRoutes.put('/change-password/:id',upload.none() ,adminChangePassword)


module.exports = {adminauthRoutes};