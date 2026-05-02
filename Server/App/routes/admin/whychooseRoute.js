let express = require('express');
const multer  = require('multer')
let {whychooseAdd} = require('../../controllers/admin/whychooseController');
let {whychooseView} = require('../../controllers/admin/whychooseController');
let {whychooseDelete} = require('../../controllers/admin/whychooseController');
let {whychooseUpdate} = require('../../controllers/admin/whychooseController');
let {multiwhychooseDelete} = require('../../controllers/admin/whychooseController');
let {editData} = require('../../controllers/admin/whychooseController');
let {statusUpdate} = require('../../controllers/admin/whychooseController');

let whychooseRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/whychoose')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/whychoose' })

whychooseRoute.post('/addwhychoose',upload.single('categoryImage'), whychooseAdd);  // http://localhost:8000/admin/whychoose/addwhychoose//
whychooseRoute.get('/viewwhychoose', whychooseView);  // http://localhost:8000/admin/whychoose/viewwhychoose
whychooseRoute.delete('/deletewhychoose/:id', whychooseDelete);  // http://localhost:8000/admin/whychoose/deletewhychoose/:id
whychooseRoute.post('/multideletewhychoose', multiwhychooseDelete);  // http://localhost:8000/admin/whychoose/multideletewhychoose
whychooseRoute.put('/updatewhychoose/:id',upload.single('categoryImage'), whychooseUpdate);  // http://localhost:8000/admin/whychoose/updatewhychoose/:id

whychooseRoute.get('/editwhychoose/:id', editData); // http:

whychooseRoute.post('/statusupdate', statusUpdate);







module.exports = {whychooseRoute};