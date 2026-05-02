const { wishlistModel } = require("../../models/wishlistModel");



// ADD ITEM
let wishlistAdd = async (req, res) => {
 
  try {
    let { id } = req.body; // ✅ extract id
    let insertObj = { ...req.body, userId: id };

    // ✅ check duplicate
    let exists = await wishlistModel.findOne({
      userId: id,
      pid: insertObj.pid,
    });

    if (exists) {
      return res.send({ status: 0, msg: "Product already in wishlist" });
    }

    // ✅ save new wishlist item
    let wishlistCollection = new wishlistModel(insertObj);
    let wishlistRes = await wishlistCollection.save();

    res.send({
      status: 1,
      msg: "Product added to wishlist",
      wishlistRes,
    });
  } catch (err) {
    console.error("Error adding to wishlist:", err);
    res.send({ status: 0, msg: "Error adding product", err });
  }
};


// VIEW ITEMS
let wishlistView = async (req, res) => {
  try {
    let {id}= req.body
    let userId = id;

    let wishlistData = await wishlistModel
      .find({ userId })
      .populate("pid", "productName salePrice productImage");

    obj = {
      status: 1,
      msg: "Wishlist fetched",
      wishlistData,
      staticPath: process.env.PRODUCTIMAGEPATH,
    };

    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error fetching wishlist",
      err,
    };
    res.send(obj);
  }
};

// DELETE SINGLE ITEM
let wishlistDelete = async (req, res) => {
    
  try {
    
    let { pid,id } = req.body;

    let delRes = await wishlistModel.findOneAndDelete({
      pid: pid,
      userId: id,
    });

    obj = {
      status: 1,
      msg: "Wishlist item deleted",
      delRes,
    };

    res.send(obj);
  } catch (err) {
    obj = {
      status: 0,
      msg: "Error deleting item",
      err,
    };
    res.send(obj);
  }
};

// CLEAR ALL ITEMS
// Controller
let wishlistClearAll = async (req, res) => {
  try {
    const userId = req.body.id; // ✅ Comes from checkToken middleware

    const delRes = await wishlistModel.deleteMany({ userId: userId });

    res.send({
      status: 1,
      msg: "All wishlist items cleared successfully",
      delRes,
    });
  } catch (err) {
    console.error("Error clearing wishlist:", err);
    res.send({
      status: 0,
      msg: "Error clearing wishlist",
      err,
    });
  }
};

module.exports = {
  wishlistAdd,
  wishlistView,
  wishlistDelete,
  wishlistClearAll,
};
