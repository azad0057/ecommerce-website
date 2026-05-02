let express = require("express")
const { checkToken } = require("../../middleware/checkToken")
const { saveOrder, verifyPayment } = require("../../controllers/website/orderController")


let orderRoute = express.Router()

orderRoute.post('/order-save',checkToken, saveOrder )
orderRoute.post('/verify-payment', checkToken, verifyPayment)

module.exports={orderRoute}