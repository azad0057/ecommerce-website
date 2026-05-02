let express = require('express');
const multer  = require('multer')
const { profileUpdate, getProfileById } = require('../../controllers/admin/profileController');



let profileRoutes = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/profile')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })





// ✅ EXISTING ROUTE: This is now correctly handled by the new getProfileById function
profileRoutes.get("/getprofile/:id", getProfileById);

profileRoutes.put('/updateprofile/:id',upload.single('categoryImage'), profileUpdate);

module.exports={profileRoutes}
