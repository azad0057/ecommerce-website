let express = require('express');
const multer  = require('multer')
const { getCompanyProfileById, CompanyprofileUpdate } = require('../../controllers/admin/companyprofileController');





let companyprofileRoutes = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/companyprofile')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// ✅ EXISTING ROUTE: This is now correctly handled by the new getcompanyProfileById function
companyprofileRoutes.get('/getcompanyprofile/:id', getCompanyProfileById);

companyprofileRoutes.put('/updatecompanyprofile/:id',upload.single('companyImage'), CompanyprofileUpdate);

module.exports={companyprofileRoutes}


