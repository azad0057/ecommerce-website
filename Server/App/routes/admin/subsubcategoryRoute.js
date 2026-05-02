let express = require('express');
const multer  = require('multer')
let {subsubcategoryAdd, subCategory} = require('../../controllers/admin/subsubcategoryController');
let {subsubcategoryView} = require('../../controllers/admin/subsubcategoryController');
let {subsubcategoryDelete} = require('../../controllers/admin/subsubcategoryController');
let {subsubcategoryUpdate} = require('../../controllers/admin/subsubcategoryController');
let {multisubsubcategoryDelete} = require('../../controllers/admin/subsubcategoryController');
let {editData} = require('../../controllers/admin/subsubcategoryController');
let {statusUpdate} = require('../../controllers/admin/subsubcategoryController');
const { parentCategory } = require('../../controllers/admin/subsubcategoryController');
const { subdataCategory } = require('../../controllers/admin/subsubcategoryController');

let subsubcategoryRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/subsubcategory')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/subsubcategory' })

subsubcategoryRoute.post('/addsubsubcategory',upload.single('subsubcategoryImage'), subsubcategoryAdd);  // http://localhost:8000/admin/subsubcategory/addsubsubcategory//
subsubcategoryRoute.get('/viewsubsubcategory', subsubcategoryView);  //c
subsubcategoryRoute.delete('/deletesubsubcategory/:id', subsubcategoryDelete);  // http://localhost:8000/admin/subsubcategory/deletesubsubcategory/:id
subsubcategoryRoute.post('/multideletesubsubcategory', multisubsubcategoryDelete);  // http://localhost:8000/admin/subsubcategory/multideletesubsubcategory
subsubcategoryRoute.put('/updatesubsubcategory/:id',upload.single('subsubcategoryImage'), subsubcategoryUpdate);  // http://localhost:8000/admin/subsubcategory/updatesubsubcategory/:id

subsubcategoryRoute.get('/editsubsubcategory/:id', editData); // http:

subsubcategoryRoute.post('/statusupdate', statusUpdate);
subsubcategoryRoute.get("/parent-category",parentCategory)
subsubcategoryRoute.get("/subcategory/:parentid",subdataCategory)







module.exports = {subsubcategoryRoute};