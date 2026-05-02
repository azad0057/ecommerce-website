let express = require('express');
const { getProduct, getCategory, allProduct, getbestSelling, gettopRated } = require('../../controllers/website/homeController');



let homeRoutes = express.Router();


homeRoutes.get('/getproduct/:pid', getProduct);  // http://localhost:8000/web/home/viewhome
homeRoutes.get('/getcategory', getCategory);

homeRoutes.get('/allproduct/:id', allProduct);

homeRoutes.get('/bestselling', getbestSelling);

homeRoutes.get('/toprated', gettopRated);



module.exports={homeRoutes}