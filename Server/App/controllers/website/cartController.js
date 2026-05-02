const { cartModel } = require("../../models/cartModel")

addTocart = async (req, res) => {
 
  try {
    
    let { id, pid, title, img, qty, price } = req.body;

    
    let cartObj = {
      productId: pid,
      productQty: qty,
      productImg: img,
      productPrice: price,
      title: title,
      userId: id 
    };

   
    let existingItem = await cartModel.findOne({ userId: id, productId: pid });

    if (existingItem) {
    
      const currentQty = Number(existingItem.productQty);
  const newQty = Number(qty);
  
  // 2. Perform the numeric addition
  existingItem.productQty = currentQty + newQty; 
  
  // OR the shorter way, which relies on the Mongoose schema casting the result:
  // existingItem.productQty += Number(qty);

  await existingItem.save();

      return res.status(200).send({
        status: 1,
        msg: "Quantity updated successfully",
        cartItem: existingItem,
      });
    } else {
     
      let cartCollection = new cartModel(cartObj); // Use 'new' keyword with Mongoose model
      let cartData = await cartCollection.save();

      return res.status(201).send({
        status: 1,
        msg: "Product added to cart",
        cartData
      });
    }
  } catch (error) {
    // 4. Error Handling
    console.error("Add to cart error:", error);
    return res.status(500).send({
      status: 0,
      msg: "Server error while adding to cart",
    });
  }
};




















// let cartCollection = await cartModel(cartObj)
// let cartData = await cartCollection.save()

// let Obj ={
//       status:1,
//       cartData,
//     msg: "Item Added To Cart Succesfully"

// }

// res.send(Obj)




viewCart = async(req,res)=>{
let {id} = req.body

let cartView = await cartModel.find({userId:id}).populate( "productId", "productName")

let Obj = {

    status:1,
    cartView
}


res.send(Obj)



}


// POST /cart/updateqty
let updateQty = async (req, res) => {
  try {
    const { pid, qty, id } = req.body;  // pid from frontend, id = user id
    const userId = id;
    const productId = pid; 

    // Validate quantity
    if (qty < 1) {
      return res.status(400).json({ success: false, message: "Quantity must be at least 1" });
    }

  
    const cartItem = await cartModel.findOne({ productId, userId });

    if (!cartItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    // Update quantity
    cartItem.productQty = qty;
    await cartItem.save();

    res.json({ success: true, message: "Quantity updated", qty });
  } catch (err) {
    console.error("Error in updateQty:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};



 const deleteCartItem = async (req, res) => {
  try {
      const { pid, id } = req.body;  // pid from frontend, id = user id
    const userId = id;
    const productId = pid;

    // Validate data
    if (!pid) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required.",
      });
    }

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID missing.",
      });
    }

    // Find and delete the cart item
    const deletedItem = await cartModel.findOneAndDelete({
      productId: pid,
      userId: userId,
    });

    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        message: "Item not found in your cart.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Item deleted successfully.",
    });
  } catch (err) {
    console.error("Error deleting cart item:", err);
    res.status(500).json({
      success: false,
      message: "Server error while deleting cart item.",
    });
  }
};





module.exports = { addTocart, viewCart, updateQty, deleteCartItem}