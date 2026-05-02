const { cartModel } = require("../../models/cartModel");
const { orderModel } = require("../../models/orderModel")
const Razorpay = require('razorpay');
var instance = new Razorpay({
   key_id: 'rzp_test_WAft3lA6ly3OBc',
   key_secret: '68E17CNWY8SemCvZ6ylOkuOY',
 });
 const crypto = require('crypto');

let saveOrder = async(req,res)=>{

  let orderObj={...req.body}
  
   if(orderObj.paymentMethod == 2){

    orderObj[ 'orderStatus'] = "process"
   

   let order = await orderModel (orderObj)
          await order.save()
   }else{

 orderObj['orderStatus']="process"
       
         orderObj['paymentStatus']=1
        let order=await orderModel(orderObj)
        let dbRes=await order.save() //Object
        let orderId=dbRes._id

        //razor Order Create
         let orderObject={
            "amount": orderObj.orderAmount*100,
            "currency": "INR",
            "receipt": orderId
        }
        let ordersRes=await instance.orders.create(orderObject)
        //Update ORDER ID
       
        let updateRes=await orderModel.updateOne(
            {_id:orderId},
            {$set:{
                razorpayOrderId:ordersRes.id //razor pay order Id
            }}
        
        )
      
        
        res.send(ordersRes)
      
        
    }
    
}





verifyPayment = async(req,res)=>{
   

    let{ razorpay_order_id, razorpay_payment_id, razorpay_signature, id}=req.body
   

    let hmac = crypto.createHmac('sha256', '68E17CNWY8SemCvZ6ylOkuOY');
    hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
    const generatedSignature = hmac.digest('hex');
    if(generatedSignature === razorpay_signature){
        //Update Payment Status in Order Table
        let updateRes=await orderModel.updateOne(
            {razorpayOrderId:razorpay_order_id},
            {$set:{
                paymentStatus:2,
                razorpayPayment:razorpay_payment_id,
                orderStatus:"process"
            }}
        )

         let userCartDelete=await cartModel.deleteMany({userId:id})
        let resObj={
            Status:1,
            Message:"Payment Verified Successfully"
        }
        res.send(resObj)
    }else{
        let resObj={
            Status:0,
            Message:"Payment Verification Failed"
        }
        res.send(resObj)
    }


    
}


module.exports = {saveOrder, verifyPayment}