let express = require('express');

const { checkToken } = require('../../middleware/checkToken');
const { addTocart, viewCart, updateQty, deleteCartItem } = require('../../controllers/website/cartController');





let cartRoute = express.Router();







cartRoute.post("/addtocart", checkToken, addTocart);
cartRoute.post("/viewcart", checkToken, viewCart);
cartRoute.post("/updateqty", checkToken, updateQty);
cartRoute.post("/delete", checkToken, deleteCartItem);



module.exports={cartRoute}