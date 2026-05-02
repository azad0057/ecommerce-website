let express = require('express');
const multer  = require('multer')
let {productAdd, subsubdataCategory, getColors, getMaterial} = require('../../controllers/admin/productController');
let {productView} = require('../../controllers/admin/productController');
let {productDelete} = require('../../controllers/admin/productController');
let {productUpdate} = require('../../controllers/admin/productController');
let {multiproductDelete} = require('../../controllers/admin/productController');
let {editData} = require('../../controllers/admin/productController');
let {statusUpdate} = require('../../controllers/admin/productController');
const { parentCategory } = require('../../controllers/admin/productController');
const { subdataCategory } = require('../../controllers/admin/productController');

let productRoute = express.Router();


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/product')
  },
  filename: function (req, file, cb) {
    
    cb(null, Date.now() + file.originalname)
  }
})

const upload = multer({ storage: storage })






// const upload = multer({ dest: 'uploads/product' })

productRoute.post('/addproduct', upload.fields(
    [
        { name: 'productImage', maxCount: 1 },
        { name: 'backImage', maxCount: 1 },
        { name: 'productGallery', maxCount: 20 },
    ]
), productAdd);  // http://localhost:8000/admin/product/addproduct//
productRoute.get('/viewproduct', productView);  //c
productRoute.delete('/deleteproduct/:id', productDelete);  // http://localhost:8000/admin/product/deleteproduct/:id
productRoute.post('/multideleteproduct', multiproductDelete);  // http://localhost:8000/admin/product/multideleteproduct
productRoute.put('/updateproduct/:id',upload.single('productImage'), productUpdate);  // http://localhost:8000/admin/product/updateproduct/:id

productRoute.get('/editproduct/:id', editData); // http:

productRoute.post('/statusupdate', statusUpdate);
productRoute.get("/parent-category",parentCategory)
productRoute.get("/subcategory/:parentid",subdataCategory) // http://localhost:8000/admin/product/subcategory/:parentid

productRoute.get("/subsubcategory/:subid",subsubdataCategory)
productRoute.get('/color', getColors); 
productRoute.get('/material', getMaterial); 




module.exports = {productRoute};