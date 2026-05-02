let express = require('express');

const { checkToken } = require('../../middleware/checkToken');
const { wishlistAdd, wishlistView, wishlistDelete, wishlistClearAll } = require('../../controllers/website/wishlistController');




let wishlistRoute = express.Router();







wishlistRoute.post("/addwishlist", checkToken, wishlistAdd);
wishlistRoute.post("/viewwishlist", checkToken, wishlistView);

wishlistRoute.post("/deletewishlist", checkToken, wishlistDelete);

wishlistRoute.post("/clearwishlist", checkToken, wishlistClearAll);

module.exports={wishlistRoute}