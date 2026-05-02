let express = require('express');
const { productDetails, getCategory, getsubCategory, getColour, getMaterial, getProductType, getProductbyType } = require('../../controllers/website/webproductController');




let webproductRoute = express.Router();




webproductRoute.get('/viewwebproduct/:slug', productDetails );  // http://localhost:8000/web/webproduct/viewwebproduct



webproductRoute.get('/getcategory', getCategory );  // http://localhost:8000/web/webproduct/getCategory
webproductRoute.get('/getsubcategory', getsubCategory );  // http://localhost:8000/web/webproduct/getsubCategory
webproductRoute.get('/getcolour', getColour );  // http://localhost:8000/web/webproduct/getColour
webproductRoute.get('/getmaterial', getMaterial );  // http://localhost:8000/web/webproduct/getMaterial
webproductRoute.get('/getproducttype', getProductType );  // http://localhost:8000/web/webproduct/getProductType
webproductRoute.get('/getproductbytype/:productType', getProductbyType );  // http://localhost:8000/web/webproduct/getProductbyType/:productType







module.exports = {webproductRoute};