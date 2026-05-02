let express = require('express');
const multer  = require('multer')
let {subcategoryAdd} = require('../../controllers/admin/subcategoryController');
let {subcategoryView} = require('../../controllers/admin/subcategoryController');
let {subcategoryDelete} = require('../../controllers/admin/subcategoryController');
let {subcategoryUpdate} = require('../../controllers/admin/subcategoryController');
let {multisubcategoryDelete} = require('../../controllers/admin/subcategoryController');
let {editData} = require('../../controllers/admin/subcategoryController');
let {statusUpdate} = require('../../controllers/admin/subcategoryController');
const { parentCategory } = require('../../controllers/admin/subcategoryController');

let subcategoryRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/subcategory')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/subcategory' })

subcategoryRoute.post('/addsubcategory',upload.single('subcategoryImage'), subcategoryAdd);  // http://localhost:8000/admin/subcategory/addsubcategory//
subcategoryRoute.get('/viewsubcategory', subcategoryView);  // http://localhost:8000/admin/subcategory/viewsubcategory
subcategoryRoute.delete('/deletesubcategory/:id', subcategoryDelete);  // http://localhost:8000/admin/subcategory/deletesubcategory/:id
subcategoryRoute.post('/multideletesubcategory', multisubcategoryDelete);  // http://localhost:8000/admin/subcategory/multideletesubcategory
subcategoryRoute.put('/updatesubcategory/:id',upload.single('subcategoryImage'), subcategoryUpdate);  // http://localhost:8000/admin/subcategory/updatesubcategory/:id

subcategoryRoute.get('/editsubcategory/:id', editData); // http:

subcategoryRoute.post('/statusupdate', statusUpdate);
subcategoryRoute.get("/parent-category",parentCategory)







module.exports = {subcategoryRoute};