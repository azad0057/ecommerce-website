let express = require('express');
const multer  = require('multer')
let {categoryAdd} = require('../../controllers/admin/categoryController');
let {categoryView} = require('../../controllers/admin/categoryController');
let {categoryDelete} = require('../../controllers/admin/categoryController');
let {categoryUpdate} = require('../../controllers/admin/categoryController');
let {multicategoryDelete} = require('../../controllers/admin/categoryController');
let {editData} = require('../../controllers/admin/categoryController');
let {statusUpdate} = require('../../controllers/admin/categoryController');

let categoryRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/category')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/category' })

categoryRoute.post('/addcategory',upload.single('categoryImage'), categoryAdd);  // http://localhost:8000/admin/category/addcategory//
categoryRoute.get('/viewcategory', categoryView);  // http://localhost:8000/admin/category/viewcategory
categoryRoute.delete('/deletecategory/:id', categoryDelete);  // http://localhost:8000/admin/category/deletecategory/:id
categoryRoute.post('/multideletecategory', multicategoryDelete);  // http://localhost:8000/admin/category/multideletecategory
categoryRoute.put('/updatecategory/:id',upload.single('categoryImage'), categoryUpdate);  // http://localhost:8000/admin/category/updatecategory/:id

categoryRoute.get('/editcategory/:id', editData); // http:

categoryRoute.post('/statusupdate', statusUpdate);







module.exports = {categoryRoute};